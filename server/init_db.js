const fs = require('fs');
const path = require('path');
const db = require('./config/db');

async function initDB() {
    try {
        const sqlPath = path.join(__dirname, '../database/event_booking_pg.sql');
        const sql = fs.readFileSync(sqlPath, 'utf8');

        console.log('Running SQL schema...');
        await db.query(sql);
        console.log('Database initialized successfully');
        process.exit(0);
    } catch (err) {
        console.error('Failed to initialize database:', err);
        process.exit(1);
    }
}

initDB();
