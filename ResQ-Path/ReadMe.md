<div align="center">

🚑 ResQ-Path: Smart City Emergency Traffic Control System

Silencing the Panic, Accelerating the Rescue.

An end-to-end "Phygital" (IoT + Web) solution designed to eliminate ambulance delays and replace loud, panic-inducing sirens with silent, localized digital alerts.

</div>

📖 Table of Contents

About the Project

Key Features

System Architecture

Tech Stack

Hardware Setup (IoT)

Getting Started

Usage Flow

Future Scope

License

🚨 About the Project

In urban environments, the "Golden Hour" of emergency response is frequently lost to severe traffic gridlocks. Furthermore, traditional clearance methods—blasting 120dB+ sirens—induce panic, distress patients, and fail to provide targeted information to traffic police at upcoming junctions.

ResQ-Path solves this by establishing an autonomous "Green Corridor".
By utilizing Live GPS Routing (OSRM), proximity algorithms (Haversine), and real-world traffic telemetry via ESP32 hardware, the system predicts the ambulance's path and sends targeted, silent alerts to the mobile devices of traffic police stationed exactly on that route.

✨ Key Features

🗺️ Live Geospatial Routing: Integrates OpenStreetMap/OSRM to calculate the fastest path to targeted hospitals. Includes a bulletproof offline-fallback for guaranteed demo stability.

📱 Smart Proximity Alerts: Continuously calculates the distance between the moving ambulance and deployed checkpoints, triggering simulated "Virtual Phone" alerts to clear specific lanes just-in-time.

🔌 Real-Time IoT Telemetry: Connects an ESP32 microcontroller array via WebSockets (MQTT) to stream live vehicle classification data (Bikes, Cars, Heavy Vehicles) directly to the web dashboard.

🗄️ SQL Mission Logging: Secure driver authentication and post-mission report generation stored persistently in an SQLite3 database.

📄 Automated Post-Action Reports: Generates a printable, official "Mission Summary" integrating both database records and active simulation analytics.

🏗️ System Architecture

The Tactical Dashboard (Web): The command center for the ambulance driver to input patient status, select destination, and monitor live ETA/Heading via a glass-morphism HUD.

The Backend (Node.js): Handles API requests, logs trips, registers drivers, and queries the database for reports.

The Hardware Node (ESP32): Placed at traffic junctions, uses an array of IR sensors to classify passing vehicles by time-obstruction and publishes the density data via MQTT.

🛠️ Tech Stack

Frontend:

HTML5, Vanilla JavaScript, CSS3

Tailwind CSS (Utility-first styling)

Leaflet.js (Interactive Maps)

MQTT.js (WebSocket client)

Backend:

Node.js & Express.js

SQLite3 (Relational Database)

Hardware / IoT:

ESP32 (WROOM-32)

C++ (Arduino Framework)

PubSubClient (MQTT Protocol via HiveMQ)

U8g2lib (OLED Display Driver)

🔌 Hardware Setup (IoT)

The system includes a dedicated live-count hardware node mimicking a smart-city traffic monitor.

Component

Pin / Connection

Description

ESP32 Dev Board

Main Brain

Handles WiFi & MQTT publishing.

IR Sensor (Left)

GPIO 14

Obstacle detection.

IR Sensor (Middle)

GPIO 27

Primary timing mechanism for classification.

IR Sensor (Right)

GPIO 26

Obstacle detection.

1.3" OLED (SH1106)

I2C (SDA 21, SCL 22)

Local visual interface for raw data.

Algorithm Note: Vehicles are classified dynamically based on sensor obstruction duration ($t < 500ms$ = 2-Wheeler, $500ms \le t < 1200ms$ = LMV, $t \ge 1200ms$ = Heavy).

🚀 Getting Started

Prerequisites

Node.js (v14 or higher)

npm (Node Package Manager)

Arduino IDE (for ESP32 flashing)

Installation

Clone the repository:

git clone [https://github.com/yourusername/ResQ-Path.git](https://github.com/yourusername/ResQ-Path.git)
cd ResQ-Path


Install Node dependencies:

npm install express sqlite3 cors body-parser


Start the Backend Server:

node server.js


The server will automatically create the ambulance_data.db SQLite file.

Access the Application:
Open your browser and navigate to: http://localhost:3000

🕹️ Usage Flow

Authentication: Enter driver details (Name, Phone, Vehicle ID) on the initial login screen.

Mission Planning: Select the pickup zone, destination hospital, and patient severity. Click Calculate Route.

Deployment: The system will draw the optimal route and automatically deploy virtual police checkpoints.

Emergency Run: Click Start. Watch the ambulance traverse the route while the HUD updates dynamically.

Smart Alerts: As the ambulance approaches a checkpoint (<300m), observe the simulated smartphone pop-up on the left.

Live Telemetry: Click Live Count Data to view the real-time MQTT feed coming from your ESP32 hardware.

Reporting: Upon arrival, the system redirects to a detailed, printable mission report.

🔭 Future Scope (B2B & B2G Scaling)

Traffic Light Pre-emption: Upgrading from smartphone alerts to automated V2I (Vehicle-to-Infrastructure) traffic light switching via LoRaWAN.

Smart City ICCC Integration: Integrating the dashboard API directly into municipal Integrated Command and Control Centers.

Predictive Analytics: Utilizing machine learning on the collected MQTT traffic data to suggest inherently less-congested routes based on time-of-day.

🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

📜 License

Distributed under the MIT License. See LICENSE for more information.

<div align="center">
<i>Developed with ❤️ for safer cities.</i>
</div>




echo "# ResQ-Path" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/meloonalbertpinto/ResQ-Path.git
git push -u origin main