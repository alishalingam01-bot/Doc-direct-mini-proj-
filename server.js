/*
// server.js
const express = require("express");
const path = require("path");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());
// Serve static files (so index.html at project root works)
app.use(express.static(__dirname));

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Alisha", // add your MySQL password if any
  database: "docdirect",
  charset: "utf8mb4"
});

db.connect((err) => {
  if (err) console.error("❌ Database connection failed:", err);
  else console.log("✅ Connected to MySQL database!");
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// ✅ Fetch doctors dynamically (UNCHANGED)
app.get("/doctors", (req, res) => {
  const lang = req.query.lang === "kn" ? "kn" : "en";
  const sql = `SELECT id, name_${lang} AS name, specialization_${lang} AS specialization, location_${lang} AS location FROM doctors`;
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Doctor Fetch Error:", err);
      return res.status(500).json({ error: "Database error while fetching doctors" });
    }
    res.json(results);
  });
});

// ✅ Register User (UNCHANGED)
app.post("/save-register", (req, res) => {
  const { name, place, mobile } = req.body;
  if (!name || !mobile)
    return res.status(400).json({ error: "Name and mobile are required" });

  const sql = `
    INSERT INTO users (name, place, mobile)
    VALUES (?, ?, ?)
    ON DUPLICATE KEY UPDATE name = VALUES(name), place = VALUES(place)
  `;
  db.query(sql, [name, place, mobile], (err) => {
    if (err) {
      console.error("Registration Error:", err);
      return res.status(500).json({ error: "Database error during registration" });
    }
    res.json({ message: "User registered successfully" });
  });
});

// ✅ Book Appointment (UNCHANGED)
app.post("/save-appointments", (req, res) => {
  const {
    mobile,
    doctor_name,
    specialization,
    location,
    appointment_date,
    appointment_time,
    symptoms,
  } = req.body;

  if (!mobile || !doctor_name || !appointment_date || !appointment_time)
    return res.status(400).json({ error: "All fields are required" });

  const checkSql = `
    SELECT * FROM appointments
    WHERE doctor_name = ? AND appointment_date = ? AND appointment_time = ?
  `;

  db.query(checkSql, [doctor_name, appointment_date, appointment_time], (err, results) => {
    if (err) return res.status(500).json({ error: "Database error checking availability" });

    if (results.length > 0)
      return res.status(409).json({ error: "Doctor is busy at that time. Please select another slot." });

    const insertSql = `
      INSERT INTO appointments (user_mobile, doctor_name, specialization, location, appointment_date, appointment_time, symptoms)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    db.query(insertSql, [mobile, doctor_name, specialization, location, appointment_date, appointment_time, symptoms], (err) => {
      if (err) {
        console.error("Appointment booking error:", err);
        return res.status(500).json({ error: "Database error while saving appointment" });
      }
      res.json({ message: "Appointment booked successfully!" });
    });
  });
});

/* ------------------------------------------------------------------
   ✅ NEW: Store Full Name + Village/City from Registration page
   - No changes to existing routes
   - Separate table: registrations(full_name, city_or_village)
   ------------------------------------------------------------------ */

// Create table if not exists (safe)
/*
db.query(
  `CREATE TABLE IF NOT EXISTS registrations (
     id INT PRIMARY KEY AUTO_INCREMENT,
     full_name VARCHAR(120) NOT NULL,
     city_or_village VARCHAR(120) NOT NULL,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
  (err) => {
    if (err) console.error("Table init (registrations) error:", err);
  }
);

// Save registration (Full Name + Village/City)
app.post("/api/register", (req, res) => {
  const fullName = (req.body.fullName || "").trim();
  const place = (req.body.place || "").trim();

  if (!fullName || !place) {
    return res.status(400).json({ error: "Full Name and Village/City are required" });
  }

  const sql = `INSERT INTO registrations (full_name, city_or_village) VALUES (?, ?)`;
  db.query(sql, [fullName, place], (err, result) => {
    if (err) {
      console.error("Registration Save Error:", err);
      return res.status(500).json({ error: "Database error while saving registration" });
    }
    res.status(201).json({ id: result.insertId, fullName, place });
  });
});

// Quick viewer (optional)
app.get("/api/registrations", (_req, res) => {
  db.query(
    `SELECT id, full_name, city_or_village, created_at
     FROM registrations ORDER BY id DESC LIMIT 20`,
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
});
*/
/*
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
*/
// server.js (cleaned and fixed version)
const express = require("express");
const path = require("path");
const mysql = require("mysql2");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 5000;

// ===== Middleware =====
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname)); // Serve frontend files like index.html

// ===== MySQL Connection =====
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Alisha", // <-- replace with your MySQL password if different
  database: "docdirect1",
  charset: "utf8mb4",
});

db.connect((err) => {
  if (err) console.error("❌ Database connection failed:", err);
  else console.log("✅ Connected to MySQL database!");
});

// ===== Serve Frontend =====
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// ===== Fetch Doctors =====
app.get("/doctors", (req, res) => {
  const lang = req.query.lang === "kn" ? "kn" : "en";
  const sql = `
    SELECT id, name_${lang} AS name, specialization_${lang} AS specialization, location_${lang} AS location 
    FROM doctors
  `;
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Doctor Fetch Error:", err);
      return res.status(500).json({ error: "Database error while fetching doctors" });
    }
    res.json(results);
  });
});

// ===== User Registration (✅ FIXED) =====
// Handles saving name, place, and mobile correctly
app.post("/api/register", (req, res) => {
  const { name, place, mobile } = req.body;

  if (!name || !mobile) {
    return res.status(400).json({ error: "Name and mobile are required" });
  }

  const sql = `
    INSERT INTO users (name, place, mobile)
    VALUES (?, ?, ?)
    ON DUPLICATE KEY UPDATE name = VALUES(name), place = VALUES(place)
  `;
  db.query(sql, [name, place, mobile], (err) => {
    if (err) {
      console.error("❌ Registration Error:", err);
      return res.status(500).json({ error: "Database error during registration" });
    }
    res.json({ message: "✅ User registered successfully!" });
  });
});

// ===== Book Appointment =====
app.post("/api/appointments", (req, res) => {
  const {
    mobile,
    doctor_name,
    specialization,
    location,
    appointment_date,
    appointment_time,
    symptoms,
  } = req.body;

  if (!mobile || !doctor_name || !appointment_date || !appointment_time) {
    return res.status(400).json({ error: "All fields are required" });
  }

  // Check if slot already taken
  const checkSql = `
    SELECT * FROM appointments
    WHERE doctor_name = ? AND appointment_date = ? AND appointment_time = ?
  `;
  db.query(checkSql, [doctor_name, appointment_date, appointment_time], (err, results) => {
    if (err) {
      console.error("Check Appointment Error:", err);
      return res.status(500).json({ error: "Database error checking availability" });
    }

    if (results.length > 0) {
      return res.status(409).json({ error: "Doctor is busy at that time. Please select another slot." });
    }
      // Convert '09:00 AM' → '09:00:00' for MySQL TIME type
function convertTo24Hour(timeStr) {
  if (!timeStr) return null;
  const [time, modifier] = timeStr.split(' ');
  let [hours, minutes] = time.split(':');
  if (modifier === 'PM' && hours !== '12') hours = String(Number(hours) + 12);
  if (modifier === 'AM' && hours === '12') hours = '00';
  return `${hours.padStart(2, '0')}:${minutes}:00`;
}

const formattedTime = convertTo24Hour(appointment_time);
    const insertSql = `
      INSERT INTO appointments (user_mobile, doctor_name, specialization, location, appointment_date, appointment_time, symptoms)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    db.query(insertSql, [mobile, doctor_name, specialization, location, appointment_date, formattedTime, symptoms], (err) => {
      if (err) {
        console.error("❌ Appointment Booking Error:", err);
        return res.status(500).json({ error: "Database error while saving appointment" });
      }
      res.json({ message: "✅ Appointment booked successfully!" });
    });
  });
});

// ===== Start Server =====
// 🧪 TEST ROUTE — insert a fake appointment into DB
/* app.get("/test-insert", (req, res) => {
  const sql = `
    INSERT INTO appointments 
    (user_mobile, doctor_name, specialization, location, appointment_date, appointment_time, symptoms)
    VALUES ('9999999999', 'Dr. Test', 'General', 'Hyderabad', '2025-10-30', '10:00 AM', 'Test symptoms')
  `;

  db.query(sql, (err, result) => {
    if (err) {
      console.error("❌ Insert Error:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: "✅ Test appointment inserted!", id: result.insertId });
  });
});
*/
// ===== Fetch Booked Time Slots for a Doctor on a Specific Date =====
app.get("/api/booked-slots", (req, res) => {
  const { doctor_name, appointment_date } = req.query;

  if (!doctor_name || !appointment_date) {
    return res.status(400).json({ error: "Doctor name and date are required" });
  }

  const sql = `
    SELECT appointment_time 
    FROM appointments 
    WHERE doctor_name = ? AND appointment_date = ?
  `;

  db.query(sql, [doctor_name, appointment_date], (err, results) => {
    if (err) {
      console.error("❌ Error fetching booked slots:", err);
      return res.status(500).json({ error: "Database error while fetching booked slots" });
    }
    const bookedTimes = results.map(row => row.appointment_time);
    res.json({ bookedTimes });
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

