-- 1️⃣ Create database
CREATE DATABASE IF NOT EXISTS docdirect1 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE docdirect1;

-- 2️⃣ Doctors table
CREATE TABLE IF NOT EXISTS doctors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  specialization VARCHAR(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  location VARCHAR(200) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  experience INT,
  contact VARCHAR(20)
);

-- 3️⃣ Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(200),
  place VARCHAR(200),
  mobile VARCHAR(20) UNIQUE NOT NULL,
  password VARCHAR(255) DEFAULT NULL
);

-- 4️⃣ Log tables
CREATE TABLE IF NOT EXISTS user_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  action TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS appointment_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  appointment_id INT,
  doctor_id INT,
  user_id INT,
  log_message TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5️⃣ Triggers
DELIMITER //
CREATE TRIGGER after_user_insert
AFTER INSERT ON users
FOR EACH ROW
BEGIN
  INSERT INTO user_logs (user_id, action)
  VALUES (NEW.id, CONCAT('New user registered: ', NEW.name));
END;
//
DELIMITER ;

DELIMITER //
CREATE TRIGGER after_appointment_insert
AFTER INSERT ON appointments
FOR EACH ROW
BEGIN
  INSERT INTO appointment_logs (appointment_id, doctor_id, user_id, log_message)
  VALUES (
    NEW.id,
    NEW.doctor_id,
    NEW.user_id,
    CONCAT('Appointment booked with doctor ID ', NEW.doctor_id,
           ' on ', NEW.appointment_date, ' at ', NEW.appointment_time)
  );
END;
//
DELIMITER ;

-- 6️⃣ Appointments table
CREATE TABLE IF NOT EXISTS appointments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  doctor_id INT NOT NULL,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  symptoms TEXT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  status VARCHAR(50) DEFAULT 'Booked',
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (doctor_id) REFERENCES doctors(id),
  UNIQUE KEY unique_booking (doctor_id, appointment_date, appointment_time)
);

-- 7️⃣ Sample doctor data
INSERT INTO doctors (name, specialization, location, experience) VALUES
('ಡಾ. ಪ್ರಿಯಾ ಶರ್ಮಾ', 'ಹೃದಯ ತಜ್ಞೆ', 'ಬೆಂಗಳೂರು', 10),
('Dr. Priya Sharma', 'Cardiologist', 'Bengaluru', 10),
('ಡಾ. ರಾಜೇಶ್ ಗೌಡ', 'ದಂತ ವೈದ್ಯ', 'ಮೈಸೂರು', 8),
('Dr. Rajesh Gowda', 'Dentist', 'Mysuru', 8),
('ಡಾ. ಸುನೀತಾ ನಾಯಕ್', 'ಚರ್ಮ ತಜ್ಞೆ', 'ಉಡುಪಿ', 12),
('Dr. Sunita Nayak', 'Dermatologist', 'Udupi', 12);
