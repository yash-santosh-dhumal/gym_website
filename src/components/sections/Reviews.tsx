"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
    {
        id: 1,
        name: "Vikram R.",
        text: "The best facility in Kharadi hands down. Joined the Evolution Plan and dropped 12kg of fat while gaining strength. The trainers don't mess around here.",
        time: "2 weeks ago",
    },
    {
        id: 2,
        name: "Sneha M.",
        text: "Pushed me past limits I didn't know I had. Group classes are electric. Worth every single penny if you're serious about your fitness.",
        time: "1 month ago",
    },
    {
        id: 3,
        name: "Aditya P.",
        text: "Extremely premium equipment, great environment, very raw and focused. The trainers actually know exercise science.",
        time: "3 months ago",
    },
    {
        id: 4,
        name: "Rohan K.",
        text: "From start to finish, the 1-on-1 coaching is unmatched. The energy on the floor is contagious.",
        time: "2 weeks ago",
    },
    {
        id: 5,
        name: "Meera T.",
        text: "Outstanding gym. No gimmicks, just hard work, science-based protocols, and real results. Highly recommend.",
        time: "4 months ago",
    },
];

export default function Reviews() {
    return (
        <section id="reviews" className="relative w-full py-32 bg-[#050505] overflow-hidden">
            {/* Gradient animated background */}
            <div className="absolute inset-0 z-0 flex items-center justify-center opacity-20">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0],
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(255,59,0,0.4)_0%,transparent_60%)] rounded-full blur-[100px]"
                />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center">
                {/* Google Stats Match Requirement */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center mb-16 text-center"
                >
                    <div className="flex items-center gap-4 mb-2">
                        <h2 className="text-6xl md:text-8xl font-black font-heading tracking-tighter">4.4</h2>
                        <div className="flex flex-col items-start pt-2">
                            <div className="flex gap-1 text-[#FF3B00] mb-1">
                                {[1, 2, 3, 4].map((i) => (
                                    <Star key={i} size={28} fill="currentColor" />
                                ))}
                                {/* Half star approximation using lucide */}
                                <div className="relative">
                                    <Star size={28} className="text-gray-600" />
                                    <div className="absolute top-0 left-0 overflow-hidden w-[40%] text-[#FF3B00]">
                                        <Star size={28} fill="currentColor" />
                                    </div>
                                </div>
                            </div>
                            <span className="text-sm font-bold uppercase tracking-widest text-gray-400">
                                (341 Reviews on Google)
                            </span>
                        </div>
                    </div>
                    <p className="text-xl text-gray-500 font-medium">Ranked #1 Elite Fitness Facility in Kharadi, Pune</p>
                </motion.div>

                {/* Carousel Marquee Container */}
                <div className="w-[100vw] relative overflow-hidden flex inset-x-0 -ml-[50vw] left-1/2 py-8">
                    <motion.div
                        animate={{ x: [0, -2000] }}
                        transition={{
                            x: {
                                repeat: Infinity,
                                repeatType: "loop",
                                duration: 40,
                                ease: "linear",
                            },
                        }}
                        className="flex gap-6 w-max items-center pr-6 hover:[animation-play-state:paused]"
                    >
                        {/* Duplicate array for seamless looping */}
                        {[...reviews, ...reviews, ...reviews].map((review, i) => (
                            <div
                                key={`${review.id}-${i}`}
                                className="w-[350px] md:w-[450px] glass-panel p-8 rounded-3xl border border-white/10 shrink-0 transform transition-transform duration-300 hover:scale-[1.02] hover:border-[#FF3B00]/40 box-glow-hover"
                            >
                                <div className="flex justify-between items-start mb-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-[#111] flex items-center justify-center font-bold text-lg border border-white/5">
                                            {review.name.charAt(0)}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-white tracking-wide">{review.name}</h4>
                                            <div className="flex gap-1 text-[#FF3B00] mt-1">
                                                {[1, 2, 3, 4, 5].map((s) => (
                                                    <Star key={s} size={12} fill="currentColor" />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google" className="w-6 h-6 grayscale opacity-80" />
                                </div>
                                <p className="text-gray-300 leading-relaxed font-sans text-sm italic">"{review.text}"</p>
                                <span className="text-xs text-gray-500 mt-6 block">{review.time}</span>
                            </div>
                        ))}
                    </motion.div>

                    {/* Fading edges */}
                    <div className="absolute top-0 left-0 w-32 md:w-64 h-full bg-gradient-to-r from-[#050505] to-transparent pointer-events-none z-10" />
                    <div className="absolute top-0 right-0 w-32 md:w-64 h-full bg-gradient-to-l from-[#050505] to-transparent pointer-events-none z-10" />
                </div>
            </div>
        </section>
    );
}
