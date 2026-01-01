import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000');

const BookingForm = ({ event }) => {
    const navigate = useNavigate();
    const [seats, setSeats] = useState(1);
    const [available, setAvailable] = useState(event.available_seats);
    const [formData, setFormData] = useState({ name: '', email: '', mobile: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        setAvailable(event.available_seats);

        socket.on('seatUpdate', (data) => {
            if (data.eventId === event.id) {
                setAvailable(data.availableSeats);
            }
        });

        return () => {
            socket.off('seatUpdate');
        };
    }, [event]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await axios.post('http://localhost:5000/bookings', {
                event_id: event.id,
                ...formData,
                quantity: seats
            });
            navigate('/booking/success', { state: { booking: res.data } });
        } catch (err) {
            setError(err.response?.data?.message || 'Booking failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white/5 p-6 rounded-2xl border border-white/10 backdrop-blur-sm sticky top-24">
            <h3 className="text-2xl font-bold mb-6">Book Tickets</h3>

            <div className="mb-6 flex justify-between items-center bg-white/5 p-4 rounded-xl">
                <div>
                    <p className="text-sm text-gray-400">Price per ticket</p>
                    <p className="text-xl font-bold text-secondary">${event.price}</p>
                </div>
                <div className="text-right">
                    <p className="text-sm text-gray-400">Available</p>
                    <p className={`text-xl font-bold ${available < 10 ? 'text-red-500 animate-pulse' : 'text-green-500'}`}>
                        {available}
                    </p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm text-gray-400 mb-1">Full Name</label>
                    <input
                        required
                        type="text"
                        className="w-full bg-dark/50 border border-white/10 rounded-lg px-4 py-2 focus:border-secondary focus:outline-none"
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                    />
                </div>
                <div>
                    <label className="block text-sm text-gray-400 mb-1">Email</label>
                    <input
                        required
                        type="email"
                        className="w-full bg-dark/50 border border-white/10 rounded-lg px-4 py-2 focus:border-secondary focus:outline-none"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                    />
                </div>
                <div>
                    <label className="block text-sm text-gray-400 mb-1">Mobile</label>
                    <input
                        required
                        type="tel"
                        className="w-full bg-dark/50 border border-white/10 rounded-lg px-4 py-2 focus:border-secondary focus:outline-none"
                        value={formData.mobile}
                        onChange={e => setFormData({ ...formData, mobile: e.target.value })}
                    />
                </div>

                <div className="py-4 border-y border-white/10">
                    <div className="flex justify-between items-center mb-2">
                        <span>Quantity</span>
                        <div className="flex items-center gap-3">
                            <button
                                type="button"
                                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                                onClick={() => setSeats(Math.max(1, seats - 1))}
                            >
                                -
                            </button>
                            <span className="font-bold w-4 text-center">{seats}</span>
                            <button
                                type="button"
                                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                                onClick={() => setSeats(Math.min(available, seats + 1))}
                                disabled={seats >= available}
                            >
                                +
                            </button>
                        </div>
                    </div>
                    <div className="flex justify-between items-center text-lg font-bold">
                        <span>Total</span>
                        <span>${(event.price * seats).toFixed(2)}</span>
                    </div>
                </div>

                {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={loading || available === 0}
                    type="submit"
                    className="w-full bg-gradient-to-r from-primary to-secondary py-3 rounded-xl font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? 'Processing...' : available === 0 ? 'Sold Out' : 'Confirm Booking'}
                </motion.button>
            </form>
        </div>
    );
};

export default BookingForm;
