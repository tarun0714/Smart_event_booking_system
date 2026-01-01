import React from 'react';
import { Link } from 'react-router-dom';
import { Ticket, Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <nav className="fixed w-full z-50 bg-dark/80 backdrop-blur-md border-b border-white/10">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-white">
                    <Ticket className="text-secondary" />
                    <span>Event<span className="text-secondary">Hub</span></span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <Link to="/" className="hover:text-secondary transition-colors">Home</Link>
                    <Link to="/events" className="hover:text-secondary transition-colors">Events</Link>
                    <Link to="/admin" className="hover:text-secondary transition-colors">Admin</Link>
                    <Link to="/events" className="bg-gradient-to-r from-primary to-secondary px-6 py-2 rounded-full font-semibold hover:opacity-90 transition-opacity">
                        Book Now
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden bg-dark border-b border-white/10 py-4 px-6 flex flex-col gap-4"
                >
                    <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
                    <Link to="/events" onClick={() => setIsOpen(false)}>Events</Link>
                    <Link to="/admin" onClick={() => setIsOpen(false)}>Admin</Link>
                </motion.div>
            )}
        </nav>
    );
};

export default Navbar;
