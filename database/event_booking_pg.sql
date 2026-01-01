-- Create tables for PostgreSQL

CREATE TABLE IF NOT EXISTS events (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    location VARCHAR(255),
    date TIMESTAMP NOT NULL,
    total_seats INT NOT NULL,
    available_seats INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    img VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS bookings (
    id SERIAL PRIMARY KEY,
    event_id INT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    mobile VARCHAR(50),
    quantity INT NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    booking_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled'))
);

-- Insert dummy data
INSERT INTO events (title, description, location, date, total_seats, available_seats, price, img) VALUES 
('Neon Music Festival', 'An electrifying music experience with top DJs.', 'Downtown Arena', '2026-06-15 18:00:00', 500, 450, 49.99, 'https://images.unsplash.com/photo-1459749411177-d4a428940315?q=80&w=1470&auto=format&fit=crop'),
('Tech Innovators Summit', 'Join the leaders in tech for a day of innovation.', 'Convention Center', '2026-07-20 09:00:00', 300, 300, 199.00, 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1470&auto=format&fit=crop'),
('Comedy Night Live', 'Laugh out loud with the best comedians in town.', 'The Laugh Club', '2026-05-10 20:00:00', 100, 20, 25.50, 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?q=80&w=1470&auto=format&fit=crop');
