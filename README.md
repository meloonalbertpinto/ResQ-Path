<div align="center">

<h1>🚑 ResQ-Path</h1>
<h3>Smart City Emergency Traffic Control System</h3>

<p><b>Silencing the Panic, Accelerating the Rescue.</b></p>

<p>
An end-to-end <b>"Phygital" (IoT + Web)</b> solution designed to eliminate ambulance delays and replace loud sirens with <b>silent, localized digital alerts</b>.
</p>

<hr width="60%">

</div>

<h2>🚨 About the Project</h2>

<p>
In urban environments, the <b>"Golden Hour"</b> is often lost due to traffic congestion.
Traditional sirens create panic, distress patients, and fail to notify the right people.
</p>

<p>
<b>ResQ-Path</b> builds an intelligent <b>Green Corridor</b> using:
</p>

<ul>
<li>📍 Live GPS Routing (OSRM)</li>
<li>📐 Haversine Algorithms</li>
<li>📡 ESP32 IoT Telemetry</li>
</ul>

<p>
It predicts ambulance routes and sends <b>targeted alerts</b> to traffic police exactly where needed.
</p>

<hr>

<h2>✨ Key Features</h2>

<ul>
<li><b>🗺️ Live Routing:</b> Fastest path via OpenStreetMap + offline fallback</li>
<li><b>📱 Smart Alerts:</b> Trigger alerts within 300m radius</li>
<li><b>🔌 IoT Telemetry:</b> ESP32 streams live traffic data via MQTT</li>
<li><b>🗄️ Data Logging:</b> SQLite-based mission tracking</li>
<li><b>📄 Reports:</b> Auto-generated mission summaries</li>
</ul>

<hr>

<h2>🏗️ System Architecture</h2>

<table align="center" border="1" cellpadding="10" cellspacing="0">
<tr>
<th>Component</th>
<th>Description</th>
</tr>

<tr>
<td><b>Frontend</b></td>
<td>Dashboard with live tracking, alerts, and ETA</td>
</tr>

<tr>
<td><b>Backend</b></td>
<td>Node.js APIs, authentication, and logging</td>
</tr>

<tr>
<td><b>ESP32 Node</b></td>
<td>Traffic monitoring using IR sensors + MQTT</td>
</tr>

</table>

<hr>

<h2>🛠️ Tech Stack</h2>

<h3>Frontend</h3>
<ul>
<li>HTML, CSS, JavaScript</li>
<li>Tailwind CSS</li>
<li>Leaflet.js</li>
<li>MQTT.js</li>
</ul>

<h3>Backend</h3>
<ul>
<li>Node.js</li>
<li>Express.js</li>
<li>SQLite3</li>
</ul>

<h3>Hardware</h3>
<ul>
<li>ESP32</li>
<li>Arduino C++</li>
<li>MQTT (HiveMQ)</li>
</ul>

<hr>

<h2>🔌 Hardware Setup</h2>

<table align="center" border="1" cellpadding="10">
<tr>
<th>Component</th>
<th>Pin</th>
<th>Description</th>
</tr>

<tr>
<td>ESP32</td>
<td>-</td>
<td>Main controller</td>
</tr>

<tr>
<td>IR Sensor (Left)</td>
<td>GPIO 14</td>
<td>Obstacle detection</td>
</tr>

<tr>
<td>IR Sensor (Middle)</td>
<td>GPIO 27</td>
<td>Timing logic</td>
</tr>

<tr>
<td>IR Sensor (Right)</td>
<td>GPIO 26</td>
<td>Obstacle detection</td>
</tr>

<tr>
<td>OLED Display</td>
<td>SDA 21 / SCL 22</td>
<td>Local display</td>
</tr>

</table>

<p align="center">
<b>Classification Logic:</b><br>
t &lt; 500ms → 2-Wheeler <br>
500ms ≤ t &lt; 1200ms → LMV <br>
t ≥ 1200ms → Heavy Vehicle
</p>

<hr>

<h2>🚀 Getting Started</h2>

<pre>
git clone https://github.com/yourusername/ResQ-Path.git
cd ResQ-Path
npm install
node server.js
</pre>

<p>Open: <b>http://localhost:3000</b></p>

<hr>

<h2>🕹️ Usage Flow</h2>

<ol>
<li>Login with driver details</li>
<li>Select route and hospital</li>
<li>Start emergency run</li>
<li>Receive smart alerts</li>
<li>View live IoT data</li>
<li>Generate report</li>
</ol>

<hr>

<h2>🔭 Future Scope</h2>

<ul>
<li>🚦 Traffic Light Automation (V2I)</li>
<li>🏙️ Smart City Integration</li>
<li>🤖 AI Traffic Prediction</li>
</ul>

<hr>

<h2>🤝 Contributing</h2>

<p>Pull requests are welcome. For major changes, open an issue first.</p>

<hr>

<h2>📜 License</h2>

<p>MIT License</p>

<hr>

<div align="center">

<h3>❤️ Developed for Safer Cities</h3>

</div>
