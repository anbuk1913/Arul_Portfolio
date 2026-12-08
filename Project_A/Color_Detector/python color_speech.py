import serial
import time
from playsound3 import playsound

arduino_port = 'COM4'  # Change to your COM port
baud_rate = 9600
ser = serial.Serial(arduino_port, baud_rate, timeout=1)
time.sleep(2)

print("Color Detection System Active...")

last_color = ""
last_detect_time = 0

while True:
    if ser.in_waiting > 0:
        color = ser.readline().decode('utf-8').strip().lower()

        if color:
            current_time = time.time()

            # If new color is detected, reset timer and update last_color
            if color != last_color:
                print(f"New color detected: {color}")
                last_color = color
                last_detect_time = current_time

            # If same color is continuously detected for 5 seconds
            elif current_time - last_detect_time >= 5:
                print(f"Color {color} stable for 5 seconds.")
                try:
                    if color == "red":
                        playsound("red.mp3")
                    elif color == "blue":
                        playsound("blue.mp3")
                    elif color == "green":
                        playsound("green.mp3")
                    else:
                        print("Unknown color, no sound file found.")
                except Exception as e:
                    print(f"Error playing sound: {e}")

                # Reset timer so it doesn’t repeat every loop
                last_detect_time = current_time

