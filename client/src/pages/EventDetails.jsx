import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { MapPin, Calendar, Clock } from 'lucide-react';
import BookingForm from '../components/BookingForm';

const EventDetails = () => {
    const { id } = useParams();
    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(`http://localhost:5000/events/${id}`)
            .then(res => {
                setEvent(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <div className="min-h-screen pt-24 text-center">Loading...</div>;
    if (!event) return <div className="min-h-screen pt-24 text-center">Event not found</div>;

    return (
        <div className="min-h-screen bg-dark">
            {/* Hero Banner */}
            <div className="relative h-[50vh]">
                <img src={event.img} alt={event.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent" />
                <div className="absolute bottom-0 left-0 p-8 container mx-auto">
                    <h1 className="text-5xl font-bold mb-4">{event.title}</h1>
                    <div className="flex gap-6 text-gray-200">
                        <div className="flex items-center gap-2">
                            <Calendar className="text-secondary" />
                            <span>{new Date(event.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="text-secondary" />
                            <span>{new Date(event.date).toLocaleTimeString()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <MapPin className="text-secondary" />
                            <span>{event.location}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 py-12 grid md:grid-cols-3 gap-12">
                {/* Left Content */}
                <div className="md:col-span-2 space-y-8">
                    <section>
                        <h2 className="text-2xl font-bold mb-4">About Event</h2>
                        <p className="text-gray-300 leading-relaxed text-lg">{event.description}</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-4">Location</h2>
                        <div className="h-64 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10">
                            <p className="text-gray-400">Google Maps Integration (Placeholder)</p>
                            {/* In real app, embed Google Maps iframe here */}
                        </div>
                    </section>
                </div>

                {/* Right Sidebar */}
                <div>
                    <BookingForm event={event} />
                </div>
            </div>
        </div>
    );
};

export default EventDetails;
