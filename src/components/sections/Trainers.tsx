"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Instagram, Twitter, Youtube } from "lucide-react";

const trainers = [
    {
        id: "alex",
        name: "Alex Mercer",
        role: "Head Strength Coach",
        bio: "Former Olympic lifting coach. Specializes in raw power development and functional hypertrophy. Will break your plateaus.",
        image: "https://images.unsplash.com/photo-1563223771-5fe4038fbfc9?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: "sarah",
        name: "Sarah Jenkins",
        role: "Hypertrophy & Dietetics",
        bio: "Pro bodybuilder and registered dietitian. Masters in sports nutrition. Expert in dramatic physical recomposition.",
        image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: "marcus",
        name: "Marcus Vance",
        role: "Conditioning Specialist",
        bio: "Ex-military combat instructor. His metabolic conditioning sessions are legendary for their intensity and results.",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800",
    },
];

export default function Trainers() {
    const [hoveredId, setHoveredId] = useState<string | null>(null);

    return (
        <section id="trainers" className="relative w-full py-32 bg-[#030303] overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="max-w-xl"
                    >
                        <h2 className="text-sm font-bold uppercase tracking-widest text-[#FF3B00] mb-3 flex items-center gap-2">
                            <span className="w-8 h-[2px] bg-[#FF3B00] inline-block" />
                            The Elite
                        </h2>
                        <h3 className="text-4xl md:text-5xl font-black font-heading uppercase tracking-tight">
                            Meet The <span className="text-glow text-white border-b-4 border-[#FF3B00] pb-1">Architects</span>
                        </h3>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {trainers.map((trainer, i) => (
                        <motion.div
                            key={trainer.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.2 }}
                            onHoverStart={() => setHoveredId(trainer.id)}
                            onHoverEnd={() => setHoveredId(null)}
                            className="group relative h-[500px] w-full rounded-2xl overflow-hidden cursor-pointer"
                        >
                            {/* Background Image */}
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-out"
                                style={{
                                    backgroundImage: `url(${trainer.image})`,
                                    filter: hoveredId === trainer.id ? "grayscale(0%)" : "grayscale(100%)",
                                    transform: hoveredId === trainer.id ? "scale(1.05)" : "scale(1)"
                                }}
                            />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent pointer-events-none" />

                            {/* Content Box */}
                            <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col justify-end">
                                <div className="relative z-10">
                                    <span className="text-[#FF3B00] font-bold text-sm tracking-widest uppercase mb-1 block">
                                        {trainer.role}
                                    </span>
                                    <h4 className="text-3xl font-black font-heading text-white">{trainer.name}</h4>

                                    {/* Sliding Bio */}
                                    <div className="overflow-hidden mt-3">
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={hoveredId === trainer.id ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <p className="text-gray-300 text-sm leading-relaxed pb-4 border-b border-white/20">
                                                {trainer.bio}
                                            </p>

                                            {/* Socials */}
                                            <div className="flex gap-4 pt-4">
                                                <a href="#" className="text-gray-400 hover:text-[#FF3B00] transition-colors group/icon">
                                                    <Instagram size={20} className="group-hover/icon:drop-shadow-[0_0_8px_rgba(255,59,0,0.8)]" />
                                                </a>
                                                <a href="#" className="text-gray-400 hover:text-[#FF3B00] transition-colors group/icon">
                                                    <Twitter size={20} className="group-hover/icon:drop-shadow-[0_0_8px_rgba(255,59,0,0.8)]" />
                                                </a>
                                                <a href="#" className="text-gray-400 hover:text-[#FF3B00] transition-colors group/icon">
                                                    <Youtube size={20} className="group-hover/icon:drop-shadow-[0_0_8px_rgba(255,59,0,0.8)]" />
                                                </a>
                                            </div>
                                        </motion.div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
