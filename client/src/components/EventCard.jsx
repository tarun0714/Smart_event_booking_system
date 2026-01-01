import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const EventCard = ({ event }) => {
    return (
        <motion.div
            whileHover={{ y: -5, boxShadow: "0 10px 30px -10px rgba(168, 85, 247, 0.3)" }}
            className="bg-white/5 rounded-2xl overflow-hidden border border-white/10 flex flex-col h-full"
        >
            <div className="relative h-48 overflow-hidden">
                <img
                    src={event.img}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-sm font-bold border border-white/10">
                    ${event.price}
                </div>
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-2 line-clamp-1">{event.title}</h3>

                <div className="space-y-2 text-gray-400 text-sm mb-6 flex-grow">
                    <div className="flex items-center gap-2">
                        <Calendar size={16} className="text-secondary" />
                        <span>{new Date(event.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-secondary" />
                        <span>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Users size={16} className={event.available_seats < 20 ? "text-red-500" : "text-green-500"} />
                        <span>{event.available_seats} seats left</span>
                    </div>
                </div>

                <Link
                    to={`/events/${event.id}`}
                    className="w-full bg-white/10 hover:bg-white/20 py-3 rounded-xl text-center font-semibold transition-colors"
                >
                    View Details
                </Link>
            </div>
        </motion.div>
    );
};

export default EventCard;
