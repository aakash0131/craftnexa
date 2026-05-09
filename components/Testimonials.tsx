"use client";

import { motion } from "framer-motion";

const testimonials = [
    {
        quote:
            "CraftNexa completely transformed our brand's online presence. The website they built was stunning — fast, clean, and perfectly on-brand. Our leads doubled within the first month.",
        name: "Rahul Sharma",
        role: "Founder, TechSpark Ventures",
        initials: "RS",
    },
    {
        quote:
            "Their 3D visualization work for our interior project was absolutely breathtaking. Clients could walk through the space before a single wall was built. Game-changing.",
        name: "Priya Mehta",
        role: "Principal Designer, Lumina Interiors",
        initials: "PM",
    },
    {
        quote:
            "The Meta and Google Ads campaigns they ran for us delivered a 4x ROAS consistently. The team is sharp, communicative, and genuinely cares about results.",
        name: "Arjun Patel",
        role: "CEO, GrowthLoop Media",
        initials: "AP",
    },
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-28 px-6 border-t border-bg-border">
            <div className="max-w-7xl mx-auto">
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-sm font-semibold text-primary uppercase tracking-widest mb-4"
                >
                    Testimonials
                </motion.p>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-4xl sm:text-5xl font-black mb-16 tracking-tight"
                >
                    Words speak louder than work?
                </motion.h2>

                <div className="grid md:grid-cols-3 gap-6">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="bg-bg-card border border-bg-border rounded-2xl p-8 flex flex-col gap-6"
                        >
                            <p className="text-text-muted leading-relaxed text-base flex-1">&ldquo;{t.quote}&rdquo;</p>
                            <div className="flex items-center gap-4 pt-4 border-t border-bg-border">
                                <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
                                    <span className="text-xs font-bold text-primary">{t.initials}</span>
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-white">{t.name}</p>
                                    <p className="text-xs text-text-muted">{t.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
