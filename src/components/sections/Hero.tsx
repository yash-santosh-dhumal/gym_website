"use client";

import { motion } from "framer-motion";
import PowerCore from "@/components/3d/PowerCore";
import MagneticButton from "@/components/ui/MagneticButton";
import { ChevronDown } from "lucide-react";

export default function Hero() {
    const sentence = "Train With Power. Transform With Precision.";
    const words = sentence.split(" ");

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.12, delayChildren: 0.04 * i },
        }),
    };

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring" as const,
                damping: 12,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: 0,
            y: 40,
        },
    };

    return (
        <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-[#030303] pt-20">
            {/* 3D Background Element */}
            <PowerCore />

            {/* Radial Gradient Overlay for depth */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,59,0,0.08)_0%,rgba(3,3,3,1)_60%)] z-0 pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 text-center flex flex-col items-center">
                {/* Animated Headline */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-wrap justify-center gap-x-4 max-w-5xl"
                >
                    {words.map((word, index) => (
                        <motion.span
                            variants={child}
                            key={index}
                            className={`text-5xl md:text-7xl lg:text-8xl font-black font-heading tracking-tighter uppercase ${word === "Power." || word === "Precision." ? "text-[#FF3B00] text-glow" : "text-white"
                                }`}
                        >
                            {word}
                        </motion.span>
                    ))}
                </motion.div>

                {/* Sub-headline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1 }}
                    className="mt-8 text-lg md:text-xl text-gray-400 font-medium max-w-2xl"
                >
                    Welcome to Nucleus. The definitive fitness experience in Pune merging elite training with raw energy.
                </motion.p>

                {/* Magnetic CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.2 }}
                    className="mt-12 flex flex-col sm:flex-row items-center gap-6"
                >
                    <MagneticButton>
                        <div className="bg-[#FF3B00] text-white px-10 py-4 border border-[#FF3B00] rounded-full font-bold text-lg tracking-wide hover:bg-[#FF6A00] transition-colors box-glow pointer-events-auto">
                            Join The Elite
                        </div>
                    </MagneticButton>
                    <MagneticButton>
                        <div className="bg-transparent text-white px-10 py-4 border border-white/20 rounded-full font-bold text-lg tracking-wide hover:border-white transition-colors glass-panel pointer-events-auto">
                            Explore Plans
                        </div>
                    </MagneticButton>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 pointer-events-none"
            >
                <span className="text-xs font-bold uppercase tracking-widest text-gray-500">Scroll</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="text-[#FF3B00]"
                >
                    <ChevronDown size={24} />
                </motion.div>
            </motion.div>
        </section>
    );
}
