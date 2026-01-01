import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Trash, Calendar, Users, DollarSign } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('events');
    const [events, setEvents] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [showModal, setShowModal] = useState(false);

    // Form State
    const [newEvent, setNewEvent] = useState({
        title: '', description: '', location: '', date: '',
        total_seats: 100, price: 0, img: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1000'
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        const [eventsRes, bookingsRes] = await Promise.all([
            axios.get('http://localhost:5000/events'),
            axios.get('http://localhost:5000/bookings')
        ]);
        setEvents(eventsRes.data);
        setBookings(bookingsRes.data);
    };

    const handleCreateEvent = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/events', newEvent);
            setShowModal(false);
            fetchData();
        } catch (err) {
            alert('Failed to create event');
        }
    };

    const handleDeleteEvent = async (id) => {
        if (!window.confirm('Are you sure?')) return;
        try {
            await axios.delete(`http://localhost:5000/events/${id}`);
            fetchData();
        } catch (err) {
            alert('Failed to delete event');
        }
    };

    return (
        <div className="min-h-screen pt-24 px-6 container mx-auto">
            <div className="flex justify-between items-center mb-12">
                <h1 className="text-4xl font-bold">Admin Dashboard</h1>
                <div className="flex gap-4">
                    <button
                        onClick={() => setActiveTab('events')}
                        className={`px-6 py-2 rounded-xl font-bold transition-colors ${activeTab === 'events' ? 'bg-secondary' : 'bg-white/5'}`}
                    >
                        Events
                    </button>
                    <button
                        onClick={() => setActiveTab('bookings')}
                        className={`px-6 py-2 rounded-xl font-bold transition-colors ${activeTab === 'bookings' ? 'bg-secondary' : 'bg-white/5'}`}
                    >
                        Bookings
                    </button>
                </div>
            </div>

            {activeTab === 'events' ? (
                <div>
                    <div className="flex justify-end mb-6">
                        <button
                            onClick={() => setShowModal(true)}
                            className="bg-primary px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-primary/80 transition-colors"
                        >
                            <Plus size={20} /> Create Event
                        </button>
                    </div>

                    <div className="grid gap-6">
                        {events.map(event => (
                            <div key={event.id} className="bg-white/5 p-6 rounded-xl flex justify-between items-center border border-white/10">
                                <div className="flex items-center gap-6">
                                    <img src={event.img} alt="" className="w-20 h-20 rounded-lg object-cover" />
                                    <div>
                                        <h3 className="text-xl font-bold">{event.title}</h3>
                                        <div className="text-sm text-gray-400 flex gap-4 mt-1">
                                            <span className="flex items-center gap-1"><Calendar size={14} /> {new Date(event.date).toLocaleDateString()}</span>
                                            <span className="flex items-center gap-1"><Users size={14} /> {event.available_seats}/{event.total_seats}</span>
                                            <span className="flex items-center gap-1"><DollarSign size={14} /> {event.price}</span>
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleDeleteEvent(event.id)}
                                    className="p-3 bg-red-500/20 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-colors"
                                >
                                    <Trash size={20} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="text-gray-400 border-b border-white/10">
                                <th className="p-4">ID</th>
                                <th className="p-4">Event</th>
                                <th className="p-4">User</th>
                                <th className="p-4">Email</th>
                                <th className="p-4">Qty</th>
                                <th className="p-4">Total</th>
                                <th className="p-4">Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map(booking => (
                                <tr key={booking.id} className="border-b border-white/5 hover:bg-white/5">
                                    <td className="p-4">#{booking.id}</td>
                                    <td className="p-4 font-bold">{booking.event_title}</td>
                                    <td className="p-4">{booking.name}</td>
                                    <td className="p-4 text-gray-400">{booking.email}</td>
                                    <td className="p-4">{booking.quantity}</td>
                                    <td className="p-4 text-green-400">${booking.total_amount}</td>
                                    <td className="p-4 text-gray-400">{new Date(booking.booking_date).toLocaleDateString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Create Event Modal */}
            <AnimatePresence>
                {showModal && (
                    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-4">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="bg-dark border border-white/10 p-8 rounded-2xl w-full max-w-lg"
                        >
                            <h2 className="text-2xl font-bold mb-6">Create New Event</h2>
                            <form onSubmit={handleCreateEvent} className="space-y-4">
                                <input placeholder="Title" required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2" value={newEvent.title} onChange={e => setNewEvent({ ...newEvent, title: e.target.value })} />
                                <textarea placeholder="Description" required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2" value={newEvent.description} onChange={e => setNewEvent({ ...newEvent, description: e.target.value })} />
                                <div className="grid grid-cols-2 gap-4">
                                    <input placeholder="Location" required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2" value={newEvent.location} onChange={e => setNewEvent({ ...newEvent, location: e.target.value })} />
                                    <input type="datetime-local" required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2" value={newEvent.date} onChange={e => setNewEvent({ ...newEvent, date: e.target.value })} />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <input type="number" placeholder="Total Seats" required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2" value={newEvent.total_seats} onChange={e => setNewEvent({ ...newEvent, total_seats: e.target.value })} />
                                    <input type="number" step="0.01" placeholder="Price" required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2" value={newEvent.price} onChange={e => setNewEvent({ ...newEvent, price: e.target.value })} />
                                </div>
                                <input placeholder="Image URL" required className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2" value={newEvent.img} onChange={e => setNewEvent({ ...newEvent, img: e.target.value })} />

                                <div className="flex justify-end gap-4 mt-8">
                                    <button type="button" onClick={() => setShowModal(false)} className="px-6 py-2 rounded-lg font-bold hover:bg-white/10">Cancel</button>
                                    <button type="submit" className="bg-primary px-6 py-2 rounded-lg font-bold">Create</button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AdminDashboard;
