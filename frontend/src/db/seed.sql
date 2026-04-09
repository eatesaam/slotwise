CREATE TABLE IF NOT EXISTS clients (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  phone TEXT,
  notes TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS services (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT,
  duration_minutes INTEGER NOT NULL,
  price REAL NOT NULL,
  is_active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS time_slots (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  date TEXT NOT NULL,
  start_time TEXT NOT NULL,
  end_time TEXT NOT NULL,
  is_available INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS appointments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  client_id INTEGER NOT NULL,
  service_id INTEGER NOT NULL,
  time_slot_id INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'scheduled',
  notes TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (client_id) REFERENCES clients(id),
  FOREIGN KEY (service_id) REFERENCES services(id),
  FOREIGN KEY (time_slot_id) REFERENCES time_slots(id)
);

INSERT OR IGNORE INTO clients (id, first_name, last_name, email, phone, notes) VALUES
(1, 'Emma', 'Johnson', 'emma@example.com', '555-0101', 'Regular client'),
(2, 'James', 'Smith', 'james@example.com', '555-0102', 'Prefers morning slots'),
(3, 'Olivia', 'Williams', 'olivia@example.com', '555-0103', NULL),
(4, 'Liam', 'Brown', 'liam@example.com', '555-0104', 'New client'),
(5, 'Sophia', 'Davis', 'sophia@example.com', '555-0105', 'VIP client');

INSERT OR IGNORE INTO services (id, name, description, duration_minutes, price, is_active) VALUES
(1, 'Deep Tissue Massage', 'Full body deep tissue therapy', 60, 120.00, 1),
(2, 'Swedish Massage', 'Relaxing full body massage', 45, 90.00, 1),
(3, 'Facial Treatment', 'Premium facial with exfoliation', 30, 75.00, 1),
(4, 'Hot Stone Therapy', 'Heated stone relaxation treatment', 75, 150.00, 1),
(5, 'Consultation', 'Initial wellness consultation', 15, 0.00, 1);

INSERT OR IGNORE INTO time_slots (id, date, start_time, end_time, is_available) VALUES
(1, date('now'), '09:00', '10:00', 1),
(2, date('now'), '10:00', '11:00', 0),
(3, date('now'), '11:00', '12:00', 1),
(4, date('now'), '13:00', '14:00', 1),
(5, date('now'), '14:00', '15:00', 0),
(6, date('now'), '15:00', '16:00', 1),
(7, date('now'), '16:00', '17:00', 1),
(8, date('now', '+1 day'), '09:00', '10:00', 1),
(9, date('now', '+1 day'), '10:00', '11:00', 1),
(10, date('now', '+1 day'), '11:00', '12:00', 1),
(11, date('now', '+1 day'), '13:00', '14:00', 1),
(12, date('now', '+1 day'), '14:00', '15:00', 1),
(13, date('now', '+2 day'), '09:00', '10:00', 1),
(14, date('now', '+2 day'), '10:00', '11:00', 1),
(15, date('now', '+2 day'), '11:00', '12:00', 1);

INSERT OR IGNORE INTO appointments (id, client_id, service_id, time_slot_id, status, notes) VALUES
(1, 1, 1, 2, 'scheduled', 'First session'),
(2, 2, 2, 5, 'scheduled', 'Weekly appointment'),
(3, 3, 3, 8, 'scheduled', NULL),
(4, 5, 4, 9, 'scheduled', 'VIP treatment');