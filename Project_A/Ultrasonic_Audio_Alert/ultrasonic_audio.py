import serial
import time
from playsound3 import playsound


# Replace 'COM4' with your Arduino port
arduino = serial.Serial('COM4', 9600)
time.sleep(2)  # Wait for connection to establish

while True:
    if arduino.in_waiting > 0:
        data = arduino.readline().decode('utf-8').strip()
        if data.isdigit():
            distance = int(data)
            print(f"Distance: {distance} cm")
            if distance <= 40:
                playsound("alert.mp3")  # Make sure this file exists in same folder
  