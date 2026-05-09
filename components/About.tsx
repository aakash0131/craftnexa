"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const words =
    "We are CraftNexa — a collective of designers, developers, marketers, 3D artists, and filmmakers united by one belief: great work changes everything. From your first MVP to a global brand campaign, we blend strategy with craft to build things that matter. Whether it's a pixel-perfect app, a viral ad campaign, or a breathtaking 3D visualization — we bring your imagination to life.".split(
        " "
    );

function AnimatedWord({ word, index, total, scrollYProgress }: {
    word: string;
    index: number;
    total: number;
    scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
    const start = index / total;
    const end = start + 1.2 / total;
    const opacity = useTransform(scrollYProgress, [start, end], [0.1, 1]);
    const color = useTransform(scrollYProgress, [start, end], ["#444444", "#ffffff"]);

    return (
        <motion.span
            style={{ opacity, color }}
            className="inline-block mr-[0.3em] mb-[0.1em]"
        >
            {word}
        </motion.span>
    );
}

export default function About() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start 0.8", "end 0.3"],
    });

    return (
        <section id="about" className="py-28 px-6">
            <div className="max-w-7xl mx-auto">

                {/* Header row */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                    <div>
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4 }}
                            className="text-sm font-semibold text-primary uppercase tracking-widest mb-3"
                        >
                            About Us
                        </motion.p>
                        <motion.h2
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-4xl sm:text-5xl font-black tracking-tight"
                        >
                            Who we are
                        </motion.h2>
                    </div>
                    <motion.a
                        href="#services"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="inline-flex items-center gap-2 text-sm text-text-muted border border-bg-border rounded-full px-5 py-2.5 hover:border-primary hover:text-primary transition-colors duration-200 self-start md:self-auto"
                    >
                        See our services
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </motion.a>
                </div>

                {/* Scroll-driven word reveal */}
                <div
                    ref={containerRef}
                    className="text-2xl sm:text-3xl lg:text-4xl font-semibold leading-[1.5] tracking-tight mb-20 max-w-5xl"
                >
                    {words.map((word, i) => (
                        <AnimatedWord
                            key={i}
                            word={word}
                            index={i}
                            total={words.length}
                            scrollYProgress={scrollYProgress}
                        />
                    ))}
                </div>

                {/* Stats row */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-5"
                >
                    {[
                        { value: "50+", label: "Projects Delivered", icon: "▲" },
                        { value: "4", label: "Service Verticals", icon: "◆" },
                        { value: "30+", label: "Happy Clients", icon: "●" },
                        { value: "100%", label: "Client Satisfaction", icon: "★" },
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: 0.1 * i }}
                            className="bg-bg-card border border-bg-border rounded-2xl px-7 py-8 flex flex-col gap-3 group hover:border-primary/40 transition-colors duration-300"
                        >
                            <span className="text-xs text-primary/60 group-hover:text-primary transition-colors duration-300">{stat.icon}</span>
                            <span className="text-4xl font-black text-primary">{stat.value}</span>
                            <span className="text-sm text-text-muted">{stat.label}</span>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
