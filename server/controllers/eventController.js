const db = require('../config/db');

// Get all events with optional filters
exports.getEvents = async (req, res) => {
    try {
        const { search, location, date } = req.query;
        let query = 'SELECT * FROM events WHERE 1=1';
        let params = [];
        let paramCount = 1;

        if (search) {
            query += ` AND title ILIKE $${paramCount}`;
            params.push(`%${search}%`);
            paramCount++;
        }
        if (location && location !== 'All') {
            query += ` AND location = $${paramCount}`;
            params.push(location);
            paramCount++;
        }
        if (date) {
            query += ` AND DATE(date) = $${paramCount}`;
            params.push(date);
            paramCount++;
        }

        query += ' ORDER BY date ASC';

        const { rows } = await db.query(query, params);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching events', error });
    }
};

// Get single event by ID
exports.getEventById = async (req, res) => {
    try {
        const { rows } = await db.query('SELECT * FROM events WHERE id = $1', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ message: 'Event not found' });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching event', error });
    }
};

// Create Event (Admin)
exports.createEvent = async (req, res) => {
    try {
        const { title, description, location, date, total_seats, price, img } = req.body;
        const { rows } = await db.query(
            'INSERT INTO events (title, description, location, date, total_seats, available_seats, price, img) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id',
            [title, description, location, date, total_seats, total_seats, price, img]
        );
        res.status(201).json({ id: rows[0].id, message: 'Event created successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error creating event', error });
    }
};

// Update Event (Admin)
exports.updateEvent = async (req, res) => {
    try {
        const { title, description, location, date, price, img } = req.body;
        await db.query(
            'UPDATE events SET title=$1, description=$2, location=$3, date=$4, price=$5, img=$6 WHERE id=$7',
            [title, description, location, date, price, img, req.params.id]
        );
        res.json({ message: 'Event updated' });
    } catch (error) {
        res.status(500).json({ message: 'Error updating event', error });
    }
};

// Delete Event (Admin)
exports.deleteEvent = async (req, res) => {
    try {
        await db.query('DELETE FROM events WHERE id=$1', [req.params.id]);
        res.json({ message: 'Event deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting event', error });
    }
};
