const db = require('../config/db');

// Create Booking
exports.createBooking = async (req, res) => {
    const client = await db.pool.connect();
    try {
        await client.query('BEGIN');

        const { event_id, name, email, mobile, quantity } = req.body;

        // Check availability with lock
        const { rows: events } = await client.query('SELECT price, available_seats, title FROM events WHERE id = $1 FOR UPDATE', [event_id]);
        if (events.length === 0) {
            await client.query('ROLLBACK');
            return res.status(404).json({ message: 'Event not found' });
        }

        const event = events[0];
        if (event.available_seats < quantity) {
            await client.query('ROLLBACK');
            return res.status(400).json({ message: 'Not enough seats available' });
        }

        const total_amount = parseFloat(event.price) * quantity;

        // Dedup seats
        await client.query('UPDATE events SET available_seats = available_seats - $1 WHERE id = $2', [quantity, event_id]);

        // Create booking
        const { rows: booking } = await client.query(
            'INSERT INTO bookings (event_id, name, email, mobile, quantity, total_amount) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id',
            [event_id, name, email, mobile, quantity, total_amount]
        );

        await client.query('COMMIT');

        // Emit socket event
        const io = req.app.get('socketio');
        io.emit('seatUpdate', { eventId: event_id, availableSeats: event.available_seats - quantity });

        res.status(201).json({
            message: 'Booking confirmed',
            bookingId: booking[0].id,
            details: {
                event: event.title,
                seats: quantity,
                total: total_amount,
                qrData: `booking:${booking[0].id}`
            }
        });

    } catch (error) {
        await client.query('ROLLBACK');
        console.error(error);
        res.status(500).json({ message: 'Booking failed', error });
    } finally {
        client.release();
    }
};

// Get Bookings (Admin)
exports.getBookings = async (req, res) => {
    try {
        const { rows } = await db.query(`
            SELECT b.*, e.title as event_title 
            FROM bookings b 
            JOIN events e ON b.event_id = e.id 
            ORDER BY b.booking_date DESC
        `);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching bookings', error });
    }
};
