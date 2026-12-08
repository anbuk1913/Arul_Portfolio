/* ======================= */
/* SMART SHOPPING TROLLEY */
/* ======================= */

#include <WiFi.h>
#include <WebServer.h>
#include <SPI.h>
#include <MFRC522.h>

/* RFID */
#define SS_PIN 5
#define RST_PIN 22

/* MOTOR */
#define MOTOR_IN1 27
#define MOTOR_IN2 26

/* SENSOR */
#define IR_SENSOR 33

/* BUZZER */
#define BUZZER 25

/* BUTTON */
#define BUTTON 4

MFRC522 rfid(SS_PIN, RST_PIN);
WebServer server(80);

/* WIFI */

const char* ssid = "S23FE";
const char* password = "Arul@2003";

/* STATIC IP */

IPAddress local_IP(192,168,1,200);
IPAddress gateway(192,168,1,1);
IPAddress subnet(255,255,255,0);

IPAddress primaryDNS(8,8,8,8);
IPAddress secondaryDNS(8,8,4,4);

/* SYSTEM */

bool doorOpen=false;
bool rejectMode=false;
bool paymentMode=false;

bool buzzerMute=false;

unsigned long doorCloseTime=0;

int irItemCount=0;

/* DOUBLE PRESS */

int buttonPressCount = 0;
unsigned long firstPressTime = 0;

/* IR EDGE */

bool lastIRState = HIGH;

/* PRODUCT */

struct Product{
byte uid[4];
String name;
int price;
};

Product products[5]={

{{0x35,0x85,0x43,0x02},"Milk",40},
{{0x94,0x44,0x61,0x7B},"Bread",30},
{{0xE4,0x4F,0x5C,0x7B},"Rice",60},
{{0x67,0x11,0x9F,0x2B},"Oil",120},
{{0xAA,0x45,0x78,0x19},"Biscuit",20}

};

/* CART */

struct Cart{
String name;
int price;
};

Cart cart[50];

int cartCount=0;
int total=0;

/* UID MATCH */

bool compareUID(byte *a,byte *b){

for(int i=0;i<4;i++){

if(a[i]!=b[i])
return false;

}

return true;
}

/* OPEN DOOR */

void openDoor(){

if(doorOpen) return;

digitalWrite(MOTOR_IN1,HIGH);
digitalWrite(MOTOR_IN2,LOW);

delay(800);

digitalWrite(MOTOR_IN1,LOW);
digitalWrite(MOTOR_IN2,LOW);

doorOpen=true;

/* 4 SECOND TIMER */

doorCloseTime = millis() + 4000;

Serial.println("Door Opened");
}

/* CLOSE DOOR */

void closeDoor(){

digitalWrite(MOTOR_IN1,LOW);
digitalWrite(MOTOR_IN2,HIGH);

delay(800);

digitalWrite(MOTOR_IN1,LOW);
digitalWrite(MOTOR_IN2,LOW);

doorOpen=false;
rejectMode=false;

Serial.println("Door Closed");
}

/* ADD ITEM */

void addItem(String name,int price){

cart[cartCount].name=name;
cart[cartCount].price=price;

cartCount++;

total += price;

Serial.println("Item Added");
}

/* REMOVE ITEM */

void removeItem(int index){

if(index>=cartCount) return;

total -= cart[index].price;

for(int i=index;i<cartCount-1;i++){

cart[i]=cart[i+1];

}

cartCount--;

if(irItemCount>0)
irItemCount--;

Serial.println("Item Removed");
}

/* REMOVE ROUTE */

void handleRemove(){

int id=server.arg("id").toInt();

removeItem(id);

server.sendHeader("Location","/");
server.send(303);
}

/* BUZZER OFF ROUTE */

void handleBuzzerOff(){

buzzerMute=true;

digitalWrite(BUZZER,LOW);

Serial.println("Buzzer OFF From Web");

server.sendHeader("Location","/");
server.send(303);
}

/* PAYMENT */

void handlePayment(){

paymentMode=true;

openDoor();

String page="";

page+="<html><body>";

page+="<h2>Payment Successful</h2>";

page+="<table border='1' style='width:100%;text-align:center'>";

page+="<tr><th>S.No</th><th>Item</th><th>Price</th></tr>";

for(int i=0;i<cartCount;i++){

page+="<tr>";

page+="<td>"+String(i+1)+"</td>";
page+="<td>"+cart[i].name+"</td>";
page+="<td>"+String(cart[i].price)+"</td>";

page+="</tr>";

}

page+="</table>";

page+="<h2>Total : "+String(total)+"</h2>";

page+="<script>window.print();</script>";

page+="</body></html>";

server.send(200,"text/html",page);
}

/* WEB PAGE */

void handleRoot(){

String upiLink="upi://pay?pa=8531001774@ptyes&pn=Shop&am="+String(total);

String page="";

page+="<html>";

page+="<head>";

page+="<meta http-equiv='refresh' content='2'>";

page+="<style>";

page+="body{";
page+="font-family:Arial;";
page+="text-align:center;";
page+="background:#f2f2f2;";
page+="margin:0;";
page+="}";

page+="h1{";
page+="background:#2196f3;";
page+="color:white;";
page+="padding:20px;";
page+="margin:0;";
page+="}";

page+="table{";
page+="border-collapse:collapse;";
page+="width:95%;";
page+="margin:auto;";
page+="background:white;";
page+="margin-top:20px;";
page+="}";

page+="th{";
page+="background:#2196f3;";
page+="color:white;";
page+="padding:12px;";
page+="}";

page+="td{";
page+="padding:12px;";
page+="border-bottom:1px solid #ddd;";
page+="text-align:center;";
page+="}";

page+="button{";
page+="padding:10px 15px;";
page+="margin:5px;";
page+="border:none;";
page+="border-radius:8px;";
page+="font-size:15px;";
page+="color:white;";
page+="cursor:pointer;";
page+="}";

page+=".remove{background:red;}";
page+=".pay{background:green;}";
page+=".done{background:orange;}";
page+=".buzzer{background:#222;}";

page+=".total{";
page+="font-size:28px;";
page+="font-weight:bold;";
page+="margin-top:20px;";
page+="}";

page+=".items{";
page+="font-size:22px;";
page+="margin-top:10px;";
page+="}";

page+="</style>";

page+="</head>";

page+="<body>";

page+="<h1>SMART SHOPPING TROLLEY</h1>";

page+="<table>";

page+="<tr>";

page+="<th>S.No</th>";
page+="<th>Item</th>";
page+="<th>Price</th>";
page+="<th>Remove</th>";

page+="</tr>";

for(int i=0;i<cartCount;i++){

page+="<tr>";

page+="<td>"+String(i+1)+"</td>";

page+="<td>"+cart[i].name+"</td>";

page+="<td>₹"+String(cart[i].price)+"</td>";

page+="<td>";

page+="<a href='/remove?id="+String(i)+"'>";
page+="<button class='remove'>X</button>";
page+="</a>";

page+="</td>";

page+="</tr>";

}

page+="</table>";

page+="<div class='total'>";
page+="Total : ₹"+String(total);
page+="</div>";

page+="<div class='items'>";
page+="Items : "+String(irItemCount);
page+="</div>";

/* PAY NOW */

page+="<a href='"+upiLink+"'>";
page+="<button class='pay'>PAY NOW</button>";
page+="</a>";

/* PAYMENT DONE */

page+="<a href='/done'>";
page+="<button class='done'>PAYMENT DONE</button>";
page+="</a>";

/* BUZZER OFF BUTTON */

page+="<a href='/buzzeroff'>";
page+="<button class='buzzer'>BUZZER OFF</button>";
page+="</a>";

page+="</body>";

page+="</html>";

server.send(200,"text/html",page);
}

/* SETUP */

void setup(){

Serial.begin(115200);

/* MOTOR */

pinMode(MOTOR_IN1,OUTPUT);
pinMode(MOTOR_IN2,OUTPUT);

/* SENSOR */

pinMode(IR_SENSOR,INPUT);

/* BUZZER */

pinMode(BUZZER,OUTPUT);

/* BUTTON */

pinMode(BUTTON,INPUT_PULLUP);

/* RFID */

SPI.begin();
rfid.PCD_Init();

/* STATIC IP */

WiFi.config(local_IP,gateway,subnet,primaryDNS,secondaryDNS);

/* WIFI */

WiFi.begin(ssid,password);

Serial.print("Connecting WiFi");

while(WiFi.status()!=WL_CONNECTED){

delay(500);
Serial.print(".");

}

Serial.println("");

Serial.println("WiFi Connected");

Serial.print("ESP32 IP : ");

Serial.println(WiFi.localIP());

/* SERVER */

server.on("/",handleRoot);

server.on("/remove",handleRemove);

server.on("/done",handlePayment);

server.on("/buzzeroff",handleBuzzerOff);

server.begin();

Serial.println("Server Started");
}

/* LOOP */

void loop(){

server.handleClient();

/* BUTTON */

if(digitalRead(BUTTON)==LOW){

delay(200);

if(paymentMode){

if(buttonPressCount==0){

buttonPressCount=1;

firstPressTime=millis();

Serial.println("First Press");

}

else if(buttonPressCount==1 && millis()-firstPressTime<1000){

Serial.println("Double Press -> Close Door");

closeDoor();

paymentMode=false;

buttonPressCount=0;

}
}

else{

rejectMode=true;

openDoor();

Serial.println("Reject Mode");

}

while(digitalRead(BUTTON)==LOW);
}

/* RFID */

if(rfid.PICC_IsNewCardPresent() && rfid.PICC_ReadCardSerial()){

byte *uid=rfid.uid.uidByte;

for(int i=0;i<5;i++){

if(compareUID(uid,products[i].uid)){

addItem(products[i].name,products[i].price);

openDoor();

}

}

delay(500);
}

/* IR SENSOR */

bool currentIR = digitalRead(IR_SENSOR);

/* MULTIPLE ITEM DETECTION */

if(doorOpen && lastIRState==HIGH && currentIR==LOW){

delay(150);

if(rejectMode){

if(cartCount>0){

cartCount--;

if(irItemCount>0)
irItemCount--;

Serial.println("Item Rejected");

}
}

else{

irItemCount++;

Serial.println("IR Item Detected");

}

/* RESET 4 SEC TIMER */

doorCloseTime = millis() + 4000;
}

lastIRState=currentIR;

/* AUTO CLOSE */

if(!paymentMode && doorOpen && millis()>doorCloseTime){

closeDoor();

}

/* PAYMENT EXIT */

if(paymentMode && irItemCount==0 && doorOpen){

Serial.println("Exit Complete");

closeDoor();

paymentMode=false;
}

/* SECURITY */

if(cartCount!=irItemCount){

if(!buzzerMute){

digitalWrite(BUZZER,HIGH);

Serial.println("⚠️ Mismatch -> Buzzer ON");

}
}

else{

digitalWrite(BUZZER,LOW);

buzzerMute=false;

}
}