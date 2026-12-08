#include <Wire.h>
#include <LiquidCrystal_I2C.h>

LiquidCrystal_I2C lcd(0x27, 16, 2); // Adjust address if needed

struct Gate {
  int in1;
  int in2;
  int out;
};

struct NotGate {
  int in;
  int out;
};

Gate sharedGates[] = {
  {2, 3, 4}, {5, 6, 7}, {8, 9, 10}, {11, 12, 13}
};

NotGate gates7404[] = {
  {2, 3}, {4, 5}, {6, 7}, {8, 10}, {13, 9}, {12, 11}
};

const char* icNumbers[] = {
  "7400", "7402", "7404", "7408", "7432", "7486"
};

const char* icTypes[] = {
  "NAND", "NOR", "NOT", "AND", "OR", "XOR"
};

void setup() {
  Serial.begin(9600);
  lcd.init();
  lcd.backlight();
  lcd.setCursor(0, 0);
  lcd.print("Logic IC Tester");
  delay(1000);

  detectIC();  // Auto detect IC on startup
}

void loop() {
  // Do nothing, run once on boot
}

void detectIC() {
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("Detecting IC...");

  for (int i = 0; i < 6; i++) {
    bool passed = false;

    switch (i) {
      case 0: passed = testIC(sharedGates, 4, "NAND"); break;
      case 1: passed = testIC(sharedGates, 4, "NOR");  break;
      case 2: passed = testNOTIC(gates7404, 6);        break;
      case 3: passed = testIC(sharedGates, 4, "AND");  break;
      case 4: passed = testIC(sharedGates, 4, "OR");   break;
      case 5: passed = testIC(sharedGates, 4, "XOR");  break;
    }

    if (passed) {
      lcd.clear();
      lcd.setCursor(0, 0);
      lcd.print("IC: ");
      lcd.print(icNumbers[i]);
      lcd.print(" ");
      lcd.print(icTypes[i]);
      lcd.setCursor(0, 1);
      lcd.print("Status: GOOD");
      Serial.println(String(icNumbers[i]) + " " + icTypes[i] + " - GOOD");
      return;
    }
  }

  // If none passed
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("Unknown IC");
  lcd.setCursor(0, 1);
  lcd.print("or BAD IC");
  Serial.println("No known IC detected.");
}

bool testIC(Gate* gates, int numGates, String type) {
  bool allPassed = true;
  for (int i = 0; i < numGates; i++) {
    pinMode(gates[i].in1, OUTPUT);
    pinMode(gates[i].in2, OUTPUT);
    pinMode(gates[i].out, INPUT);
    for (int a = 0; a <= 1; a++) {
      for (int b = 0; b <= 1; b++) {
        digitalWrite(gates[i].in1, a);
        digitalWrite(gates[i].in2, b);
        delay(5);
        int out = digitalRead(gates[i].out);
        int expected = computeExpected(type, a, b);
        if (out != expected) allPassed = false;
      }
    }
  }
  return allPassed;
}

bool testNOTIC(NotGate* gates, int numGates) {
  bool allPassed = true;
  for (int i = 0; i < numGates; i++) {
    pinMode(gates[i].in, OUTPUT);
    pinMode(gates[i].out, INPUT);
    for (int a = 0; a <= 1; a++) {
      digitalWrite(gates[i].in, a);
      delay(5);
      int out = digitalRead(gates[i].out);
      int expected = !a;
      if (out != expected) allPassed = false;
    }
  }
  return allPassed;
}

int computeExpected(String type, int a, int b) {
  if (type == "NAND") return !(a & b);
  if (type == "NOR")  return !(a | b);
  if (type == "AND")  return a & b;
  if (type == "OR")   return a | b;
  if (type == "XOR")  return a ^ b;
  return -1;
}