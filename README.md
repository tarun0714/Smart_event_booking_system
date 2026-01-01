# Smart Event Booking System

A full-stack (PERN) web application for browsing events and booking tickets with real-time seat availability updates.

## 🚀 Features

### User Features
-   **Landing Page**: Modern, animated hero section and "How it Works" guide.
-   **Event Exploration**: Browse upcoming events with search and filter capabilities (by location, date).
-   **Event Details**: View comprehensive event info, pricing, and location (integrated Google Maps placeholder).
-   **Smart Booking System**:
    -   Real-time seat availability check.
    -   Concurrent booking handling (locking mechanism to prevent overbooking).
    -   Dynamic price calculation based on quantity.
-   **Ticket Generation**: Successful bookings generate a unique QR code ticket.

### Admin Features
-   **Dashboard**: Manage events and view bookings.
-   **Event Management**: Create, Update, and Delete events.
-   **Booking Overview**: View a list of all successful bookings across the system.

### Technical Highlights
-   **Real-time Updates**: Uses `Socket.IO` to broadcast seat updates instantly to all connected clients.
-   **Database**: PostgreSQL with transaction support for data integrity.
-   **UI/UX**: Built with React, Tailwind CSS (Dark Mode), and Framer Motion for smooth animations.

---

## 🛠️ Tech Stack

**Frontend:**
-   React (Vite)
-   Tailwind CSS
-   Framer Motion (Animations)
-   Axios (API Requests)
-   Socket.IO Client

**Backend:**
-   Node.js & Express
-   PostgreSQL (Database)
-   `pg` (PostgreSQL client)
-   Socket.IO (Real-time communication)

**Tools:**
-   Git & GitHub

---

## ⚙️ Installation & Setup

### Prerequisites
-   Node.js (v14+ recommended)
-   PostgreSQL installed and running

### 1. Database Setup
1.  Open your PostgreSQL tool (pgAdmin or psql).
2.  Create a new database named `event_booking`.
3.  The schema and initial data will be automatically set up by the backend initialization script, or you can manually run the SQL in `database/event_booking_pg.sql`.

### 2. Backend Setup
Navigate to the `server` directory and install dependencies:

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory with your database credentials:

```ini
PORT=5000
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=your_password  # <--- Update this
DB_NAME=event_booking
DB_PORT=5432
```

Initialize the database tables:
```bash
node init_db.js
```

Start the server:
```bash
npm start
```
*Server will run on `http://localhost:5000`*

### 3. Frontend Setup
Open a new terminal, navigate to the `client` directory and install dependencies:

```bash
cd client
npm install
```

Start the development server:
```bash
npm run dev
```
*Application will run on `http://localhost:5173`*

---

## 📂 Project Structure

```
Smart_Event_Booking_System/
├── client/                 # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/     # Reusable UI components (Navbar, EventCard, etc.)
│   │   ├── pages/          # Page views (Landing, EventListing, Admin, etc.)
│   │   ├── index.css       # Global styles & Tailwind directives
│   │   └── main.jsx        # Entry point
│   ├── tailwind.config.js  # Tailwind CSS configuration
│   └── vite.config.js      # Vite configuration
│
├── server/                 # Backend (Node.js + Express)
│   ├── config/             # Database connection configuration
│   ├── controllers/        # Request handling logic
│   ├── routes/             # API route definitions
│   ├── database/           # SQL schema scripts
│   ├── init_db.js          # DB initialization script
│   └── server.js           # Main server file
│
└── README.md               # Project documentation
```

## 🔌 API Endpoints

### Events
-   `GET /events`: List all events (supports `?search=`, `?location=`, `?date=`).
-   `GET /events/:id`: Get details of a single event.
-   `POST /events`: Create a new event (Admin).
-   `DELETE /events/:id`: Delete an event (Admin).

### Bookings
-   `POST /bookings`: Create a new booking.
-   `GET /bookings`: Get all bookings (Admin).

---

## 🤝 Contributing
1.  Fork the repository.
2.  Create a feature branch (`git checkout -b feature/AmazingFeature`).
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4.  Push to the branch (`git push origin feature/AmazingFeature`).
5.  Open a Pull Request.
