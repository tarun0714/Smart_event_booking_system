import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { QRCodeCanvas } from 'qrcode.react';
import { motion } from 'framer-motion';
import { Download, CheckCircle } from 'lucide-react';

const BookingSuccess = () => {
    const location = useLocation();
    const booking = location.state?.booking;

    if (!booking) return <div className="text-center pt-24">No booking found.</div>;

    const downloadQR = () => {
        const canvas = document.getElementById('qr-code');
        const pngUrl = canvas.toDataURL("image/png").replace("image/png", "image/octet-stream");
        let downloadLink = document.createElement("a");
        downloadLink.href = pngUrl;
        downloadLink.download = `ticket-${booking.bookingId}.png`;
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
    };

    return (
        <div className="min-h-screen pt-24 pb-12 px-6 flex items-center justify-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/5 p-8 rounded-3xl border border-white/10 max-w-md w-full text-center relative overflow-hidden"
            >
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-secondary" />

                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                    className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/30"
                >
                    <CheckCircle size={40} className="text-white" />
                </motion.div>

                <h1 className="text-3xl font-bold mb-2">Booking Confirmed!</h1>
                <p className="text-gray-400 mb-8">Get ready for an amazing experience.</p>

                <div className="bg-white p-6 rounded-2xl mb-8 mx-auto w-fit">
                    <QRCodeCanvas id="qr-code" value={JSON.stringify(booking.details)} size={180} />
                </div>

                <div className="space-y-4 mb-8 text-left bg-black/20 p-4 rounded-xl">
                    <div className="flex justify-between">
                        <span className="text-gray-400">Event</span>
                        <span className="font-semibold">{booking.details.event}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-400">Tickets</span>
                        <span className="font-semibold">{booking.details.seats}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-400">Total Paid</span>
                        <span className="font-semibold text-secondary text-xl">${booking.details.total.toFixed(2)}</span>
                    </div>
                </div>

                <div className="space-y-3">
                    <button
                        onClick={downloadQR}
                        className="w-full bg-white text-dark font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors"
                    >
                        <Download size={20} /> Download Ticket
                    </button>
                    <Link
                        to="/events"
                        className="block w-full border border-white/20 hover:bg-white/5 py-3 rounded-xl font-semibold transition-colors"
                    >
                        Browse More Events
                    </Link>
                </div>
            </motion.div>
        </div>
    );
};

export default BookingSuccess;
