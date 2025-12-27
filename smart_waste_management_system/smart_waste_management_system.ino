#include <ESP8266WiFi.h>
#include <FirebaseESP8266.h>
#include <time.h>
#include "config.h"

#define echoPin D6 
#define trigPin D5
#define buzzerPin D2
#define redPin D1
#define yellowPin D7
#define greenPin D8

#define MAX_DIST 9.4
#define MIN_DIST 1.2
#define GMT_OFFSET_SEC 3600
#define DAYLIGHT_OFFSET_SEC 0

FirebaseData fbdo;
FirebaseConfig config;
FirebaseAuth auth;

int distance;
long duration;
float fillPercent;
String status;
String color;
String id;
String timestamp;

//definisanje kordinata lokacije
float lat=43.35291318273092;
float lng=17.811046736909972;
String place="Univerzitet Dzemal Bijedic Mostar";

void setup() { 
  Serial.begin(115200);
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(buzzerPin, OUTPUT);
  pinMode(redPin, OUTPUT);
  pinMode(yellowPin, OUTPUT);
  pinMode(greenPin, OUTPUT);
  configTime(GMT_OFFSET_SEC, DAYLIGHT_OFFSET_SEC,"pool.ntp.org");

  Serial.println("Ultrasonic sensor test udaljenosti");
  Serial.println("with Aries V2.0");

  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  Serial.print("Connecting to WiFi");
  while(WiFi.status() !=WL_CONNECTED){
    delay(500);
    Serial.print(".");
  }
 config.database_url = FIREBASE_URL;//ovo je host na firebaseu
 config.signer.tokens.legacy_token=FIREBASE_SECRET;//ovo je data secret key

  Firebase.begin(&config, &auth);
  Firebase.reconnectWiFi(true);
}


void loop() {
 digitalWrite(trigPin,LOW);
 delayMicroseconds(2);

 digitalWrite(trigPin,HIGH);
 delayMicroseconds(10);
 digitalWrite(trigPin,LOW); 

 duration=pulseIn(echoPin, HIGH);
 distance=duration*0.034/2;
 id="b1";
  if(distance>MAX_DIST)
  {
    distance=MAX_DIST;
  }
  if(distance<MIN_DIST){
    distance=MIN_DIST;
  }
  fillPercent=(MAX_DIST-distance)*100/(MAX_DIST-MIN_DIST);

 Serial.print("Popunjenost: ");
 Serial.print(fillPercent);
 Serial.println(" %");

  if(fillPercent<=20){
    status="SMALL_AMOUNT_OF_GARBAGE";
    digitalWrite(buzzerPin,LOW);
    digitalWrite(greenPin, HIGH);
    digitalWrite(yellowPin, LOW);
    digitalWrite(redPin, LOW);
    color="GREEN";
   
  }
  else if(fillPercent<80){
    status="MEDIUM_AMOUNT_OF_GARBAGE";
     digitalWrite(buzzerPin,LOW);

    digitalWrite(yellowPin, HIGH);
    digitalWrite(greenPin, LOW);
    digitalWrite(redPin, LOW);
    color="YELLOW";
  }
  else{
    digitalWrite(buzzerPin,HIGH);
    status="FULL";
    digitalWrite(greenPin, LOW);
    digitalWrite(yellowPin, LOW);
    digitalWrite(redPin, HIGH);
    color="RED";
  }
  timestamp=getCurrentTime();
  Firebase.setString(fbdo, "bins/bin1/id", id);
  Firebase.setString(fbdo,"bins/bin1/location/place", place);
  Firebase.setFloat(fbdo, "bins/bin1/location/lat", lat);
  Firebase.setFloat(fbdo,"bins/bin1/location/lng", lng);
  Firebase.setString(fbdo,"bins/bin1/lastMeasured", timestamp);
  
  if(Firebase.setFloat(fbdo,"bins/bin1/fillPercent", fillPercent)){
    Serial.println("fillPercent updated");
  } else {
    Serial.println(fbdo.errorReason());
  }

  if(Firebase.setString(fbdo,"bins/bin1/priority", color)){
    Serial.println("Color was updated");
  }else{
    Serial.println(fbdo.errorReason());
  }

  if(Firebase.setString(fbdo,"bins/bin1/status", status)){
    Serial.println("status updated");
  }else {
    Serial.println(fbdo.errorReason());
  }

 delay(30000);
}

void buzzerBeep() {

    digitalWrite(buzzerPin,HIGH);
    delay(500);
    digitalWrite(buzzerPin,LOW);
    delay(500);
    digitalWrite(buzzerPin,HIGH);
    delay(500);
    digitalWrite(buzzerPin,LOW);
    delay(500);
    digitalWrite(buzzerPin,HIGH);
    delay(500);
    digitalWrite(buzzerPin,LOW);
    delay(500);
}
String getCurrentTime(){
    struct tm timeinfo;

  if (!getLocalTime(&timeinfo)) {
    return "Time not set";
  }
  char buffer[30];
  strftime(buffer, sizeof(buffer), "%d.%m.%Y %H:%M:%S", &timeinfo);
  return String(buffer);
}