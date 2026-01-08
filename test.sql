-- Create Database
CREATE DATABASE IF NOT EXISTS docdirect1
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE docdirect1;

-- USERS TABLE
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  place VARCHAR(100),
  mobile VARCHAR(15) UNIQUE
);

-- DOCTORS TABLE
DROP TABLE IF EXISTS doctors;

CREATE TABLE doctors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name_en VARCHAR(100) NOT NULL,
  specialization_en VARCHAR(100),
  location_en VARCHAR(100),
  name_kn VARCHAR(100),
  specialization_kn VARCHAR(100),
  location_kn VARCHAR(100)
);

-- Insert doctors (English + Kannada)
INSERT INTO doctors (name_en, specialization_en, location_en, name_kn, specialization_kn, location_kn) VALUES
('Dr. Meera Sharma', 'Cardiologist', 'Hyderabad', 'ಡಾ. ಮೀರಾ ಶರ್ಮಾ', 'ಹೃದಯರೋಗ ತಜ್ಞೆ', 'ಹೈದರಾಬಾದ್'),
('Dr. Ravi Kumar', 'Dermatologist', 'Bangalore', 'ಡಾ. ರವಿ ಕುಮಾರ್', 'ಚರ್ಮ ತಜ್ಞ', 'ಬೆಂಗಳೂರು'),
('Dr. Sneha Reddy', 'Pediatrician', 'Chennai', 'ಡಾ. ಸ್ನೇಹಾ ರೆಡ್ಡಿ', 'ಮಕ್ಕಳ ವೈದ್ಯೆ', 'ಚೆನ್ನೈ'),
('Dr. Arjun Singh', 'Neurologist', 'Mumbai', 'ಡಾ. ಅರ್ಜುನ್ ಸಿಂಗ್', 'ಮೆದುಳು ತಜ್ಞ', 'ಮುಂಬೈ');

-- APPOINTMENTS TABLE
DROP TABLE IF EXISTS appointments;

CREATE TABLE appointments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_mobile VARCHAR(15) NOT NULL,
  doctor_name VARCHAR(100) NOT NULL,
  specialization VARCHAR(100),
  location VARCHAR(100),
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  symptoms VARCHAR(255)
);
