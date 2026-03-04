"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Dumbbell, Menu, X } from "lucide-react";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() ?? 0;
        if (latest > 100 && latest > previous) {
            setHidden(true);
        } else {
            setHidden(false);
        }
        setScrolled(latest > 50);
    });

    const navLinks = [
        { name: "Programs", href: "#programs" },
        { name: "Memberships", href: "#memberships" },
        { name: "Trainers", href: "#trainers" },
        { name: "Reviews", href: "#reviews" },
    ];

    return (
        <>
            <motion.nav
                variants={{
                    visible: { y: 0 },
                    hidden: { y: "-100%" },
                }}
                animate={hidden ? "hidden" : "visible"}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${scrolled ? "bg-black/60 backdrop-blur-md border-b border-white/10" : "bg-transparent"
                    }`}
            >
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <a href="#" className="flex items-center gap-2 group cursor-pointer">
                        <motion.div
                            whileHover={{ rotate: 180 }}
                            transition={{ duration: 0.4 }}
                            className="text-[#FF3B00]"
                        >
                            <Dumbbell size={32} />
                        </motion.div>
                        <span className="font-heading font-black text-2xl tracking-tighter uppercase">
                            Nucleus<span className="text-[#FF3B00]">.</span>
                        </span>
                    </a>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-sm font-semibold text-gray-300 hover:text-white transition-colors relative group"
                            >
                                {link.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#FF3B00] transition-all group-hover:w-full" />
                            </a>
                        ))}
                        <button className="bg-[#FF3B00] text-white px-6 py-2.5 rounded-full font-bold text-sm tracking-wide hover:bg-[#FF6A00] transition-colors box-glow box-glow-hover cursor-pointer">
                            Join Now
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-white"
                        onClick={() => setMobileMenuOpen(true)}
                    >
                        <Menu size={28} />
                    </button>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
                    animate={{ opacity: 1, backdropFilter: "blur(16px)" }}
                    exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
                    className="fixed inset-0 z-[60] bg-black/90 flex flex-col items-center justify-center"
                >
                    <button
                        className="absolute top-6 right-6 text-white"
                        onClick={() => setMobileMenuOpen(false)}
                    >
                        <X size={32} />
                    </button>
                    <div className="flex flex-col gap-8 text-center">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-3xl font-heading font-bold hover:text-[#FF3B00] transition-colors"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                        <button className="mt-4 bg-[#FF3B00] text-white px-8 py-3 rounded-full font-bold text-lg tracking-wide hover:bg-[#FF6A00] transition-colors box-glow">
                            Join Now
                        </button>
                    </div>
                </motion.div>
            )}
        </>
    );
}
