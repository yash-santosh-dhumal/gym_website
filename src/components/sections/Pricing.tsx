"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X } from "lucide-react";

const plans = [
    {
        id: "basic",
        name: "Base Core",
        monthlyPrice: 2000,
        yearlyPrice: 16000, // Roughly 2 months free equivalent
        features: [
            { name: "Full Gym Access", included: true },
            { name: "Free Weights & Machines", included: true },
            { name: "Group Classes", included: false },
            { name: "1-on-1 Training", included: false },
            { name: "Nutritional Plan", included: false },
        ],
    },
    {
        id: "pro",
        name: "Elite Power",
        monthlyPrice: 4000,
        yearlyPrice: 35000,
        popular: true,
        features: [
            { name: "Full Gym Access", included: true },
            { name: "Free Weights & Machines", included: true },
            { name: "Unlimited Group Classes", included: true },
            { name: "2x 1-on-1 Sessions/mo", included: true },
            { name: "Basic Nutritional Plan", included: false },
        ],
    },
    {
        id: "vip",
        name: "Absolute VIP",
        monthlyPrice: 8000,
        yearlyPrice: 75000,
        features: [
            { name: "Priority Gym Access", included: true },
            { name: "Free Weights & Machines", included: true },
            { name: "Unlimited Group Classes", included: true },
            { name: "Unlimited 1-on-1 Training", included: true },
            { name: "Custom Diet & Supplements", included: true },
        ],
    },
];

function AnimatedNumber({ value }: { value: number }) {
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        let start = displayValue;
        const end = value;
        if (start === end) return;

        const duration = 500; // ms
        let startTime: number | null = null;

        const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);

            // easeOutExpo
            const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

            setDisplayValue(Math.floor(start + (end - start) * easeProgress));

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                setDisplayValue(end);
            }
        };

        requestAnimationFrame(animate);
    }, [value]);

    return <span>₹{displayValue.toLocaleString("en-IN")}</span>;
}

export default function Pricing() {
    const [isYearly, setIsYearly] = useState(false);

    return (
        <section id="memberships" className="relative w-full py-32 bg-[#050505] overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-sm font-bold uppercase tracking-widest text-[#FF3B00] mb-3"
                    >
                        Invest In Yourself
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black font-heading uppercase tracking-tight mb-8"
                    >
                        Membership <span className="text-glow text-[#FF3B00]">Tiers</span>
                    </motion.h3>

                    {/* Toggle Switch */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="flex items-center justify-center gap-4"
                    >
                        <span className={`font-bold uppercase tracking-wider ${!isYearly ? "text-white" : "text-gray-500"}`}>
                            Monthly
                        </span>
                        <button
                            onClick={() => setIsYearly(!isYearly)}
                            className="relative w-20 h-10 rounded-full bg-[#1A1A1A] border border-[#FF3B00]/30 transition-colors cursor-pointer flex items-center px-1 box-glow-hover"
                        >
                            <motion.div
                                animate={{ x: isYearly ? 40 : 0 }}
                                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                className="w-8 h-8 rounded-full bg-[#FF3B00] shadow-[0_0_10px_rgba(255,59,0,0.8)]"
                            />
                        </button>
                        <span className={`font-bold uppercase tracking-wider flex items-center gap-2 ${isYearly ? "text-[#FF3B00]" : "text-gray-500"}`}>
                            Yearly
                            <span className="text-[10px] bg-[#FF3B00]/20 text-[#FF3B00] px-2 py-1 rounded-full border border-[#FF3B00]/50 absolute -right-16 md:-right-24 top-0 -mt-2 animate-bounce">
                                SAVE 20%
                            </span>
                        </span>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-6xl mx-auto">
                    {plans.map((plan, i) => (
                        <motion.div
                            key={plan.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.15 }}
                            whileHover={{ y: -10 }}
                            className={`relative glass-panel rounded-3xl p-8 flex flex-col ${plan.popular ? "border-[#FF3B00]/60 box-glow scale-105 z-10" : "border-white/10"
                                }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#FF3B00] text-white px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(255,59,0,0.6)] animate-pulse">
                                    Most Popular
                                </div>
                            )}

                            <h4 className="text-2xl font-black font-heading mb-2 text-white">{plan.name}</h4>
                            <div className="text-5xl font-black mb-6 text-[#FF3B00] flex items-end">
                                <AnimatedNumber value={isYearly ? plan.yearlyPrice : plan.monthlyPrice} />
                                <span className="text-sm font-normal text-gray-500 mb-2 ml-1">/{isYearly ? "yr" : "mo"}</span>
                            </div>

                            <div className="w-full h-px bg-gradient-to-r from-transparent via-[#FF3B00]/30 to-transparent mb-8" />

                            <ul className="flex-grow flex flex-col gap-4 mb-8">
                                {plan.features.map((feature, idx) => (
                                    <motion.li
                                        key={idx}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.3 + (idx * 0.1) }}
                                        className="flex items-center gap-3"
                                    >
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${feature.included ? "bg-[#FF3B00]/20 text-[#FF3B00]" : "bg-white/5 text-gray-600"
                                            }`}>
                                            {feature.included ? <Check size={14} strokeWidth={3} /> : <X size={14} strokeWidth={3} />}
                                        </div>
                                        <span className={`text-sm ${feature.included ? "text-gray-300 font-medium" : "text-gray-600 line-through"}`}>
                                            {feature.name}
                                        </span>
                                    </motion.li>
                                ))}
                            </ul>

                            <button className={`w-full py-4 rounded-xl font-bold uppercase tracking-widest transition-all ${plan.popular
                                    ? "bg-[#FF3B00] text-white hover:bg-[#FF6A00] box-glow-hover"
                                    : "bg-white/5 text-white hover:bg-white/10 border border-white/10 hover:border-white/30"
                                }`}>
                                Select Tier
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
