"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Dumbbell, Users, Activity, HeartPulse, Sparkles, Scale } from "lucide-react";

const services = [
    {
        id: "personal-training",
        title: "Personal Training",
        icon: Dumbbell,
        description: "One-on-one elite coaching tailored to your specific biomechanics and goals.",
        details: "Our certified master trainers design precise programs based on comprehensive physical assessments. Includes nutritional guidance, regular progress tracking, and 24/7 accountability. Transform faster with expert eyes on every rep.",
    },
    {
        id: "group-classes",
        title: "Group Classes",
        icon: Users,
        description: "High-energy collective sessions designed to push your limits in a motivating environment.",
        details: "From HIIT to functional circuits, join a community that trains hard together. Classes are structured yet dynamic, led by instructors who know how to extract your absolute best in a fast-paced group setting.",
    },
    {
        id: "strength",
        title: "Strength Protocol",
        icon: Activity,
        description: "Progressive overload regimens focusing on raw power, hypertrophy, and lifting mechanics.",
        details: "Master the compound lifts: squat, bench, deadlift, and overhead press. We track your 1RM progression and utilize advanced periodization to ensure you continuously break through plateaus without overtraining.",
    },
    {
        id: "cardio",
        title: "Cardio Conditioning",
        icon: HeartPulse,
        description: "Advanced stamina and endurance protocols for sustained athletic output.",
        details: "Go beyond the treadmill. We use rowers, assault bikes, sled pushes, and targeted heart-rate zone training to build an engine that won't quit. Burn fat efficiently while preserving hard-earned muscle mass.",
    },
    {
        id: "zumba",
        title: "Zumba & Rhythm",
        icon: Sparkles,
        description: "Dynamic cardiovascular workouts fusing Latin rhythms with interval training.",
        details: "Experience fitness disguised as a party. These sessions enhance coordination, agility, and cardiovascular health while burning up to 800 calories per hour in a relentlessly positive, music-driven atmosphere.",
    },
    {
        id: "transformation",
        title: "Evolution Plan",
        icon: Scale,
        description: "Comprehensive 12-week overhaul encompassing training, diet, and lifestyle optimization.",
        details: "The ultimate commitment. This is a rigorous, holistic approach designed for dramatic physical recomposition. You get customized meal plans, daily check-ins, supplement protocols, and dedicated 1-on-1 coaching.",
    },
];

function ServiceCard({ service, onClick }: { service: any; onClick: () => void }) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [rotateX, setRotateX] = useState(0);
    const [rotateY, setRotateY] = useState(0);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateXValue = ((y - centerY) / centerY) * -10;
        const rotateYValue = ((x - centerX) / centerX) * 10;

        setRotateX(rotateXValue);
        setRotateY(rotateYValue);
    };

    const handleMouseLeave = () => {
        setRotateX(0);
        setRotateY(0);
    };

    const Icon = service.icon;

    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={onClick}
            animate={{ rotateX, rotateY }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="glass-panel p-8 rounded-2xl cursor-pointer group box-glow-hover transition-all duration-300 relative overflow-hidden"
            style={{ transformPerspective: 1000 }}
        >
            {/* Hover background element */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF3B00]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />

            <div className="relative z-10 flex flex-col h-full">
                <div className="w-14 h-14 rounded-xl bg-[#1A1A1A] border border-white/10 flex items-center justify-center mb-6 group-hover:bg-[#FF3B00]/20 group-hover:border-[#FF3B00]/50 transition-colors duration-300">
                    <Icon size={28} className="text-[#FF3B00] group-hover:animate-pulse" />
                </div>
                <h3 className="text-2xl font-bold font-heading mb-3 text-white group-hover:text-[#FF3B00] transition-colors">
                    {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed font-sans text-sm flex-grow">
                    {service.description}
                </p>
                <div className="mt-6 flex items-center text-xs font-bold uppercase tracking-wider text-[#FF3B00] opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                    <span>Explore Details</span>
                    <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                </div>
            </div>
        </motion.div>
    );
}

export default function Services() {
    const [selectedService, setSelectedService] = useState<any | null>(null);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="programs" className="relative w-full py-32 bg-[#050505] overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#FF3B00]/5 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#FF3B00]/5 blur-[150px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="max-w-xl"
                    >
                        <h2 className="text-sm font-bold uppercase tracking-widest text-[#FF3B00] mb-3 flex items-center gap-2">
                            <span className="w-8 h-[2px] bg-[#FF3B00] inline-block" />
                            Our Disciplines
                        </h2>
                        <h3 className="text-4xl md:text-5xl font-black font-heading uppercase tracking-tight">
                            Forged Through <br />
                            <span className="text-glow text-white border-b-4 border-[#FF3B00] pb-1">Science & Sweat</span>
                        </h3>
                    </motion.div>
                    <motion.p
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-gray-400 max-w-sm md:text-right"
                    >
                        Choose your protocol. Each program is engineered to extract maximum physical potential using proven methodologies.
                    </motion.p>
                </div>

                <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, i) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 50 }}
                            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                        >
                            <ServiceCard service={service} onClick={() => setSelectedService(service)} />
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Modal / Dialog for Details */}
            <AnimatePresence>
                {selectedService && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedService(null)}
                            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100] cursor-pointer"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="fixed inset-0 m-auto w-full max-w-lg h-fit max-h-[90vh] z-[101] flex items-center justify-center p-6 pointer-events-none"
                        >
                            <div className="bg-[#0A0A0A] border border-[#FF3B00]/30 rounded-3xl p-8 relative overflow-hidden pointer-events-auto shadow-[0_0_50px_rgba(255,59,0,0.15)] flex flex-col">
                                <button
                                    onClick={() => setSelectedService(null)}
                                    className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors"
                                >
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>

                                <div className="w-16 h-16 rounded-2xl bg-[#FF3B00]/10 border border-[#FF3B00]/30 flex items-center justify-center mb-6">
                                    <selectedService.icon size={32} className="text-[#FF3B00]" />
                                </div>

                                <h4 className="text-3xl font-black font-heading mb-2">{selectedService.title}</h4>
                                <p className="text-[#FF3B00] font-medium mb-6">{selectedService.description}</p>
                                <p className="text-gray-300 leading-relaxed font-sans">{selectedService.details}</p>

                                <button className="mt-10 bg-[#FF3B00] text-white py-4 rounded-xl font-bold uppercase tracking-wider hover:bg-[#FF6A00] transition-colors box-glow">
                                    Join Program
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </section>
    );
}
