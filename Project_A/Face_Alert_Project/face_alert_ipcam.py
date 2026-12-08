import cv2
import mediapipe as mp
import threading
import time
from playsound import playsound
import numpy as np

# ---------- CONFIG ----------
IP_CAMERA_URL = "http://192.0.0.4:8080/video"  # change to your phone’s stream URL
AUDIO_PATH = "alert.mp3"                         # path to your audio file (in same folder)
COOLDOWN_SECONDS = 6.0
MIN_FACE_DETECTION_CONFIDENCE = 0.5
# ----------------------------

_last_play_time = 0.0
_play_lock = threading.Lock()

def play_audio_nonblocking(audio_path):
    def _player(path):
        try:
            playsound(path)
        except Exception as e:
            print("Audio playback error:", e)
    t = threading.Thread(target=_player, args=(audio_path,), daemon=True)
    t.start()

def maybe_play(audio_path):
    global _last_play_time
    now = time.time()
    with _play_lock:
        if now - _last_play_time >= COOLDOWN_SECONDS:
            _last_play_time = now
            play_audio_nonblocking(audio_path)

def main():
    cap = cv2.VideoCapture(IP_CAMERA_URL)
    if not cap.isOpened():
        print("Unable to open video stream. Check IP_CAMERA_URL and Wi-Fi connection.")
        return

    mp_face = mp.solutions.face_detection
    mp_drawing = mp.solutions.drawing_utils

    with mp_face.FaceDetection(min_detection_confidence=MIN_FACE_DETECTION_CONFIDENCE) as face_detector:
        while True:
            success, frame = cap.read()
            if not success:
                print("Frame not received, retrying...")
                time.sleep(0.5)
                continue

            img_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            results = face_detector.process(img_rgb)

            face_found = False
            if results.detections:
                for det in results.detections:
                    face_found = True
                    mp_drawing.draw_detection(frame, det)

            if face_found:
                maybe_play(AUDIO_PATH)

            cv2.imshow("Face Detection (Wireless Camera)", frame)
            if cv2.waitKey(1) & 0xFF == ord('q'):
                break

    cap.release()
    cv2.destroyAllWindows()

if __name__ == "__main__":
    main()
