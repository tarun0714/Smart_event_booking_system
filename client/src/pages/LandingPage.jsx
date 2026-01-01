import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Shield, Zap } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="min-h-screen pt-20">
            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20 z-0 animate-pulse" />
                <div className="container mx-auto px-6 text-center relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400"
                    >
                        Discover & Book <br /> Amazing Events
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto"
                    >
                        Secure your spot instantly with real-time seat tracking and seamless digital ticketing.
                    </motion.p>
                    <motion.div
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        <Link to="/events" className="bg-secondary px-8 py-3 rounded-full text-lg font-bold hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] transition-shadow">
                            Explore Events
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-dark/50">
                <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
                    {[
                        { icon: <Zap size={40} />, title: "Real-time Booking", desc: "Live seat availability updates." },
                        { icon: <Shield size={40} />, title: "Secure Payments", desc: "100% safe and encrypted transactions." },
                        { icon: <Calendar size={40} />, title: "Instant Tickets", desc: "Get QR code tickets immediately." }
                    ].map((feature, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -10 }}
                            className="bg-white/5 p-8 rounded-2xl backdrop-blur-sm border border-white/5"
                        >
                            <div className="text-secondary mb-4">{feature.icon}</div>
                            <h3 className="text-2xl font-bold mb-2">{feature.title}</h3>
                            <p className="text-gray-400">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
