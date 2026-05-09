"use client";

import { motion } from "framer-motion";

const highlights = ["UI/UX Design", "Web Development", "Marketing", "3D & Design", "Production"];

export default function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col justify-center px-6 pt-24 pb-16 overflow-hidden">
            {/* Background grid */}
            <div
                className="absolute inset-0 opacity-[0.04]"
                style={{
                    backgroundImage:
                        "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                    backgroundSize: "60px 60px",
                }}
            />

            <div className="relative max-w-7xl mx-auto w-full">
                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 border border-bg-border rounded-full px-4 py-1.5 mb-8"
                >
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-sm text-text-muted">Open to new projects</span>
                </motion.div>

                {/* Main headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-5xl sm:text-7xl lg:text-8xl font-black leading-[1.0] tracking-tight mb-6"
                >
                    <span className="text-white">Your </span>
                    <span className="text-primary">Imagination,</span>
                    <br />
                    <span className="text-white">Our </span>
                    <span className="text-primary">Creation.</span>
                </motion.h1>

                {/* Sub-headline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-lg sm:text-xl text-text-muted max-w-2xl mb-10 leading-relaxed"
                >
                    CraftNexa is a full-service creative agency crafting bold digital experiences,
                    powerful marketing, stunning 3D visuals, and cinematic production — all under one roof.
                </motion.p>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="flex flex-col sm:flex-row gap-4 mb-16"
                >
                    <a
                        href="#contact"
                        className="inline-flex items-center justify-center gap-2 bg-primary text-bg-dark font-bold px-8 py-4 rounded-full text-base hover:bg-yellow-400 transition-colors duration-200"
                    >
                        Start a Project
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </a>
                    <a
                        href="#work"
                        className="inline-flex items-center justify-center gap-2 border border-bg-border text-white font-semibold px-8 py-4 rounded-full text-base hover:border-primary hover:text-primary transition-colors duration-200"
                    >
                        View Our Work
                    </a>
                </motion.div>

                {/* Service tags */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="flex flex-wrap gap-3"
                >
                    {highlights.map((tag, i) => (
                        <span
                            key={i}
                            className="text-xs font-medium px-3 py-1.5 rounded-full border border-bg-border text-text-muted"
                        >
                            {tag}
                        </span>
                    ))}
                </motion.div>
            </div>

            {/* Scroll indicator — animated mouse */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
            >
                {/* Mouse outline */}
                <div className="w-6 h-10 rounded-full border-2 border-bg-border flex items-start justify-center pt-1.5">
                    {/* Scrolling dot */}
                    <motion.div
                        animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
                        transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                        className="w-1 h-1.5 rounded-full bg-primary"
                    />
                </div>
                {/* Chevrons */}
                <motion.div
                    animate={{ y: [0, 4, 0], opacity: [0.4, 1, 0.4] }}
                    transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                    className="flex flex-col items-center gap-0.5"
                >
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                        <path d="M1 1l4 4 4-4" stroke="#888" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                        <path d="M1 1l4 4 4-4" stroke="#555" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </motion.div>
            </motion.div>
        </section>
    );
}
