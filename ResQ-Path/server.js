const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// --- Database Setup ---
const db = new sqlite3.Database('./ambulance_data.db', (err) => {
    if (err) console.error(err.message);
    else {
        console.log('Connected to SQLite database.');
        
        // Table 1: Drivers (Note: Primary Key is 'id')
        db.run(`CREATE TABLE IF NOT EXISTS active_duty (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            driver_name TEXT,
            phone_number TEXT,
            vehicle_number TEXT,
            login_time DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

        // Table 2: Trips
        db.run(`CREATE TABLE IF NOT EXISTS trips (
            trip_id INTEGER PRIMARY KEY AUTOINCREMENT,
            driver_id INTEGER,
            source_location TEXT,
            hospital_name TEXT,
            patient_condition TEXT,
            start_time DATETIME DEFAULT CURRENT_TIMESTAMP,
            status TEXT DEFAULT 'PLANNED',
            FOREIGN KEY(driver_id) REFERENCES active_duty(id)
        )`);
    }
});

// --- API Routes ---

// 1. Driver Login
app.post('/api/start-duty', (req, res) => {
    const { driverName, phoneNumber, vehicleNumber } = req.body;
    const sql = `INSERT INTO active_duty (driver_name, phone_number, vehicle_number) VALUES (?, ?, ?)`;
    db.run(sql, [driverName, phoneNumber, vehicleNumber], function(err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ message: "success", driverId: this.lastID });
    });
});

// 2. Register Trip
app.post('/api/start-trip', (req, res) => {
    const { driverId, source, hospital, condition } = req.body;
    const sql = `INSERT INTO trips (driver_id, source_location, hospital_name, patient_condition) VALUES (?, ?, ?, ?)`;
    db.run(sql, [driverId, source, hospital, condition], function(err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ message: "Trip Planned", tripId: this.lastID });
    });
});

// 3. Update Status
app.post('/api/update-status', (req, res) => {
    const { tripId, status } = req.body;
    const sql = `UPDATE trips SET status = ? WHERE trip_id = ?`;
    db.run(sql, [status, tripId], function(err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ message: "Status Updated" });
    });
});

// 4. Get Trip Details for Report (FIXED JOIN QUERY)
app.get('/api/trip-details/:tripId', (req, res) => {
    const { tripId } = req.params;
    
    // Join logic: trips.driver_id should match active_duty.id
    const sql = `
        SELECT 
            t.source_location, t.hospital_name, t.patient_condition, t.start_time, t.status,
            d.driver_name, d.phone_number, d.vehicle_number
        FROM trips t
        LEFT JOIN active_duty d ON t.driver_id = d.id
        WHERE t.trip_id = ?
    `;

    db.get(sql, [tripId], (err, row) => {
        if (err) {
            console.error("Database Error:", err.message);
            res.status(400).json({ error: err.message });
            return;
        }
        if (!row) {
            res.status(404).json({ error: "Trip not found" });
            return;
        }
        res.json(row);
    });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));