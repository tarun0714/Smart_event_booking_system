import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Filter } from 'lucide-react';
import EventCard from '../components/EventCard';

const EventListing = () => {
    const [events, setEvents] = useState([]);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('All');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchEvents();
    }, [filter]); // Re-fetch when filter changes, or can filter client-side

    const fetchEvents = async () => {
        try {
            // Ideally pass query params here
            // const res = await axios.get(`http://localhost:5000/events?search=${search}&location=${filter}`);
            const res = await axios.get('http://localhost:5000/events');
            setEvents(res.data);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    const filteredEvents = events.filter(e =>
        e.title.toLowerCase().includes(search.toLowerCase()) &&
        (filter === 'All' || e.location === filter)
    );

    const locations = ['All', ...new Set(events.map(e => e.location))];

    return (
        <div className="min-h-screen pt-24 px-6 container mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
                <h1 className="text-4xl font-bold">Upcoming Events</h1>

                <div className="flex gap-4 w-full md:w-auto">
                    <div className="relative flex-grow md:flex-grow-0">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                        <input
                            type="text"
                            placeholder="Search events..."
                            className="bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-secondary w-full md:w-64"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="relative">
                        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                        <select
                            className="bg-white/5 border border-white/10 rounded-xl pl-10 pr-8 py-3 appearance-none focus:outline-none focus:border-secondary"
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                        >
                            {locations.map(loc => (
                                <option key={loc} value={loc} className="bg-dark text-white">{loc}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {loading ? (
                <div className="text-center py-20">Loading events...</div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredEvents.map(event => (
                        <EventCard key={event.id} event={event} />
                    ))}
                    {filteredEvents.length === 0 && (
                        <div className="col-span-full text-center py-20 text-gray-400">
                            No events found matching your criteria.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default EventListing;
