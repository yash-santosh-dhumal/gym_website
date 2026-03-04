"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { MoveHorizontal } from "lucide-react";

// Placeholder data since we don't have actual images
const transformations = [
    { id: 1, name: "Marcus T.", loss: "-15kg", time: "12 Weeks" },
    { id: 2, name: "Sarah J.", loss: "-8kg", time: "10 Weeks" },
    { id: 3, name: "David R.", loss: "-20kg", time: "16 Weeks" },
    { id: 4, name: "Emma L.", loss: "-12kg", time: "14 Weeks" },
];

function BeforeAfterSlider({ item }: { item: any }) {
    const [sliderPosition, setSliderPosition] = useState(50);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMove = (clientX: number) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
        const percent = (x / rect.width) * 100;
        setSliderPosition(percent);
    };

    const onMouseMove = (e: React.MouseEvent) => {
        if (!isDragging) return;
        handleMove(e.clientX);
    };

    const onTouchMove = (e: React.TouchEvent) => {
        if (!isDragging) return;
        handleMove(e.touches[0].clientX);
    };

    return (
        <div
            ref={containerRef}
            className="relative w-[350px] md:w-[450px] h-[500px] md:h-[600px] rounded-2xl overflow-hidden cursor-ew-resize group shadow-2xl shrink-0"
            onMouseMove={onMouseMove}
            onTouchMove={onTouchMove}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onTouchEnd={() => setIsDragging(false)}
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
        >
            {/* Before Image (Background) */}
            <div className="absolute inset-0 bg-[#111] flex flex-col items-center justify-center p-8 text-center border border-white/5 rounded-2xl pointer-events-none">
                <span className="text-gray-600 font-bold uppercase tracking-widest text-2xl mb-4">Before</span>
                <div className="w-24 h-24 rounded-full bg-gray-800 animate-pulse mb-6" />
                <p className="text-gray-500 font-sans">Starting point. Untrained state. High body fat, low muscle mass.</p>
                <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay" />
            </div>

            {/* After Image (Foreground, clipped) */}
            <div
                className="absolute inset-0 bg-[#0A0A0A] flex flex-col items-center justify-center p-8 text-center border-l-2 border-[#FF3B00] shadow-[0_0_20px_rgba(255,59,0,0.5)] pointer-events-none"
                style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
            >
                <span className="text-[#FF3B00] font-bold uppercase tracking-widest text-2xl mb-4">After</span>
                <div className="w-24 h-24 rounded-full bg-[#FF3B00]/20 border-2 border-[#FF3B00] flex items-center justify-center mb-6">
                    <span className="text-[#FF3B00] font-bold">PRO</span>
                </div>
                <p className="text-gray-300 font-sans">Peak condition. Shredded. {item.loss} fat loss over {item.time}.</p>
                <div className="absolute inset-0 bg-noise opacity-20 mix-blend-overlay" />
            </div>

            {/* Slider Handle */}
            <div
                className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
            >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-black">
                    <MoveHorizontal size={20} />
                </div>
            </div>

            {/* Info Badge */}
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center z-10 pointer-events-none">
                <h4 className="text-white font-bold text-lg drop-shadow-md">{item.name}</h4>
                <div className="bg-[#FF3B00] text-white px-3 py-1 rounded-full text-xs font-bold tracking-wider">
                    {item.loss} IN {item.time.toUpperCase()}
                </div>
            </div>
        </div>
    );
}

export default function Gallery() {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-[#030303]">
            <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">

                {/* Header */}
                <div className="absolute top-24 left-6 md:left-24 z-10 w-full max-w-4xl pr-6">
                    <motion.h2
                        className="text-sm font-bold uppercase tracking-widest text-[#FF3B00] mb-3 flex items-center gap-2"
                    >
                        <span className="w-8 h-[2px] bg-[#FF3B00] inline-block" />
                        Hall of Fame
                    </motion.h2>
                    <motion.h3 className="text-4xl md:text-5xl lg:text-7xl font-black font-heading uppercase tracking-tight text-white mb-4">
                        Proof, <span className="text-gray-600">Not Promises.</span>
                    </motion.h3>
                    <p className="text-gray-400 max-w-xl text-lg relative pl-4 border-l-2 border-[#FF3B00]/30">
                        Swipe or scroll to see the physical recompositions achieved through the Nucleus protocol.
                        Drag the slider on each card to reveal the before and after states.
                    </p>
                </div>

                {/* Horizontal Scroll Gallery */}
                <motion.div style={{ x }} className="flex gap-8 px-6 md:px-24 mt-40 pb-16 w-max">
                    {transformations.map((item) => (
                        <BeforeAfterSlider key={item.id} item={item} />
                    ))}

                    {/* Join CTA Card */}
                    <div className="w-[350px] md:w-[450px] h-[500px] md:h-[600px] shrink-0 rounded-2xl border border-dashed border-white/20 flex flex-col items-center justify-center p-10 text-center glass-panel group hover:border-[#FF3B00]/50 transition-colors">
                        <h4 className="text-3xl font-black font-heading mb-4 group-hover:text-[#FF3B00] transition-colors">You Are Next.</h4>
                        <p className="text-gray-400 mb-8 font-sans">Stop waiting for the perfect time. The protocol is ready. Are you?</p>
                        <button className="bg-white text-black px-8 py-3 rounded-full font-bold uppercase tracking-widest hover:bg-[#FF3B00] hover:text-white transition-colors box-glow-hover">
                            Start Your Journey
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
