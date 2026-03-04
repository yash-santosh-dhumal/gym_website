"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle2 } from "lucide-react";

export default function Contact() {
    const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
            setFormData({ name: "", email: "", phone: "", message: "" });

            setTimeout(() => {
                setIsSuccess(false);
            }, 5000);
        }, 1500);
    };

    const handlePhoneClick = () => {
        window.location.href = "tel:+919373319078";
    };

    const handleWhatsAppClick = () => {
        window.open("https://wa.me/919373319078", "_blank");
    };

    return (
        <section id="contact" className="relative w-full py-32 bg-[#030303] overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-sm font-bold uppercase tracking-widest text-[#FF3B00] mb-3"
                    >
                        Start Your Evolution
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black font-heading uppercase tracking-tight"
                    >
                        Connect With <span className="text-glow text-[#FF3B00]">Nucleus</span>
                    </motion.h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info & Map */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex flex-col gap-8"
                    >
                        <div className="glass-panel p-8 rounded-3xl border border-white/5 flex flex-col gap-6">
                            <h4 className="text-2xl font-black font-heading uppercase tracking-widest text-white border-b border-white/10 pb-4">Headquarters</h4>

                            <div className="flex items-start gap-4 group">
                                <div className="w-12 h-12 rounded-full bg-[#111] flex flex-shrink-0 items-center justify-center text-[#FF3B00] group-hover:bg-[#FF3B00] group-hover:text-white transition-colors duration-300">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <h5 className="font-bold text-white mb-1">Location</h5>
                                    <p className="text-gray-400 font-sans text-sm leading-relaxed max-w-sm">
                                        Mayfield Estates, opp. MIO Palazzo, off Dholepatil Farms Road, Tulaja Bhawani Nagar, Kharadi, Pune, Maharashtra 411014
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 group cursor-pointer" onClick={handlePhoneClick}>
                                <div className="w-12 h-12 rounded-full bg-[#111] flex items-center justify-center text-[#FF3B00] group-hover:bg-[#FF3B00] group-hover:text-white transition-colors duration-300">
                                    <Phone size={20} />
                                </div>
                                <div>
                                    <h5 className="font-bold text-white mb-1">Call Us</h5>
                                    <p className="text-gray-400 font-sans text-sm group-hover:text-white transition-colors">
                                        +91 93733 19078
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 group relative">
                                <div className="w-12 h-12 rounded-full bg-[#111] flex items-center justify-center text-[#FF3B00] group-hover:bg-[#FF3B00] group-hover:text-white transition-colors duration-300">
                                    <Clock size={20} />
                                </div>
                                <div>
                                    <h5 className="font-bold text-white mb-1">Training Hours</h5>
                                    <p className="text-gray-400 font-sans text-sm">Mon - Sat: 5:00 AM - 11:00 PM</p>
                                    <p className="text-[#FF3B00] italic font-sans text-xs mt-1">Sun: 6:00 AM - 12:00 PM (Recovery Only)</p>
                                </div>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="flex gap-4">
                            <button
                                onClick={handleWhatsAppClick}
                                className="flex-1 glass-panel border border-[#25D366]/30 hover:border-[#25D366] py-4 rounded-full flex items-center justify-center gap-3 transition-colors bg-[#050505] group"
                            >
                                <MessageCircle size={20} className="text-[#25D366] group-hover:scale-110 transition-transform" />
                                <span className="font-bold text-white uppercase tracking-wider text-sm">WhatsApp</span>
                            </button>
                            <button
                                onClick={handlePhoneClick}
                                className="flex-1 glass-panel border border-white/10 hover:border-white/30 py-4 rounded-full flex items-center justify-center gap-3 transition-colors bg-[#050505] group"
                            >
                                <Phone size={20} className="text-gray-400 group-hover:text-white transition-colors" />
                                <span className="font-bold text-white uppercase tracking-wider text-sm">Call Now</span>
                            </button>
                        </div>

                        {/* Map Placeholder/Embed */}
                        <div className="w-full h-64 rounded-3xl overflow-hidden glass-panel border border-white/10 relative group grayscale hover:grayscale-0 transition-all duration-700">
                            <div className="absolute inset-0 bg-[#FF3B00]/5 z-10 pointer-events-none group-hover:bg-transparent transition-colors duration-500" />
                            <iframe
                                title="Nucleus Location"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15129.563065660888!2d73.93172085!3d18.55648815!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c3da8a1762c5%3A0xe67db06d64998781!2sKharadi%2C%20Pune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1714000000000!5m2!1sen!2sin"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={false}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="glass-panel p-8 md:p-12 rounded-3xl border border-white/5 relative overflow-hidden"
                    >
                        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#FF3B00]/10 blur-[100px] rounded-full pointer-events-none" />

                        <h4 className="text-3xl font-black font-heading mb-2 text-white">Join The Forge</h4>
                        <p className="text-gray-400 mb-8 font-sans">Leave your details and our elite coordinators will get back to you immediately.</p>

                        <form onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-10">
                            <div className="flex flex-col gap-2 relative group">
                                <label className="text-xs uppercase tracking-widest font-bold text-gray-500 group-focus-within:text-[#FF3B00] transition-colors">Full Name</label>
                                <input
                                    required
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="John Doe"
                                    className="w-full bg-transparent border-b-2 border-white/10 p-2 text-white placeholder:text-white/20 focus:outline-none focus:border-[#FF3B00] transition-colors font-sans"
                                />
                            </div>

                            <div className="flex flex-col gap-2 relative group">
                                <label className="text-xs uppercase tracking-widest font-bold text-gray-500 group-focus-within:text-[#FF3B00] transition-colors">Email Address</label>
                                <input
                                    required
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    placeholder="john@example.com"
                                    className="w-full bg-transparent border-b-2 border-white/10 p-2 text-white placeholder:text-white/20 focus:outline-none focus:border-[#FF3B00] transition-colors font-sans"
                                />
                            </div>

                            <div className="flex flex-col gap-2 relative group">
                                <label className="text-xs uppercase tracking-widest font-bold text-gray-500 group-focus-within:text-[#FF3B00] transition-colors">Phone Number</label>
                                <input
                                    required
                                    type="tel"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    placeholder="+91 90000 00000"
                                    className="w-full bg-transparent border-b-2 border-white/10 p-2 text-white placeholder:text-white/20 focus:outline-none focus:border-[#FF3B00] transition-colors font-sans"
                                />
                            </div>

                            <div className="flex flex-col gap-2 relative group">
                                <label className="text-xs uppercase tracking-widest font-bold text-gray-500 group-focus-within:text-[#FF3B00] transition-colors">Your Goal</label>
                                <textarea
                                    required
                                    rows={3}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    placeholder="Drop 10kg, build raw strength, etc..."
                                    className="w-full bg-transparent border-b-2 border-white/10 p-2 text-white placeholder:text-white/20 focus:outline-none focus:border-[#FF3B00] transition-colors font-sans resize-none"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting || isSuccess}
                                className={`mt-4 w-full py-4 rounded-xl font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all duration-300 ${isSuccess
                                        ? "bg-green-600 text-white shadow-[0_0_20px_rgba(22,163,74,0.4)]"
                                        : isSubmitting
                                            ? "bg-[#111] text-gray-500 border border-white/10"
                                            : "bg-[#FF3B00] text-white hover:bg-[#FF6A00] box-glow-hover"
                                    }`}
                            >
                                <AnimatePresence mode="wait">
                                    {isSubmitting ? (
                                        <motion.div
                                            key="loading"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className="w-5 h-5 border-2 border-gray-400 border-t-white rounded-full animate-spin"
                                        />
                                    ) : isSuccess ? (
                                        <motion.div
                                            key="success"
                                            initial={{ opacity: 0, scale: 0.5 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0 }}
                                            className="flex items-center gap-2"
                                        >
                                            <CheckCircle2 size={20} />
                                            <span>Request Received</span>
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="default"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className="flex items-center gap-2"
                                        >
                                            <Send size={18} />
                                            <span>Submit Request</span>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
