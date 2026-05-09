"use client";

import { motion } from "framer-motion";

const projects = [
    {
        title: "BrandFlow App",
        category: "UI/UX Design · Web Development",
        year: "2024",
        color: "from-blue-900/40 to-blue-950/60",
    },
    {
        title: "LuxeSpace Interiors",
        category: "3D Design · Interior Visualization",
        year: "2024",
        color: "from-purple-900/40 to-purple-950/60",
    },
    {
        title: "PulseAds Campaign",
        category: "Meta Ads · Performance Marketing",
        year: "2024",
        color: "from-green-900/40 to-green-950/60",
    },
    {
        title: "NovaTech Mobile App",
        category: "Mobile Development · UI/UX",
        year: "2023",
        color: "from-orange-900/40 to-orange-950/60",
    },
    {
        title: "AuraFilms Brand Reel",
        category: "Production · Videography",
        year: "2023",
        color: "from-red-900/40 to-red-950/60",
    },
    {
        title: "ShopNexa E-commerce",
        category: "E-commerce · Web Development",
        year: "2023",
        color: "from-yellow-900/40 to-yellow-950/60",
    },
];

export default function Work() {
    return (
        <section id="work" className="py-28 px-6 border-t border-bg-border">
            <div className="max-w-7xl mx-auto">
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-sm font-semibold text-primary uppercase tracking-widest mb-4"
                >
                    Featured Work
                </motion.p>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-4xl sm:text-5xl font-black mb-4 tracking-tight"
                >
                    Beyond aesthetics
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-text-muted text-lg max-w-2xl mb-16"
                >
                    Shaping strategy, systems & scalable solutions. Every project tells a story.
                </motion.p>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {projects.map((project, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.08 }}
                            className={`group relative rounded-2xl border border-bg-border overflow-hidden bg-gradient-to-br ${project.color} cursor-pointer`}
                        >
                            {/* Placeholder visual */}
                            <div className="h-52 flex items-center justify-center">
                                <div className="w-16 h-16 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center">
                                    <span className="text-2xl font-black text-white/20">CN</span>
                                </div>
                            </div>

                            {/* Card footer */}
                            <div className="px-6 py-5 border-t border-bg-border flex items-end justify-between">
                                <div>
                                    <p className="font-bold text-white mb-1">{project.title}</p>
                                    <p className="text-xs text-text-muted">{project.category}</p>
                                </div>
                                <span className="text-xs text-text-muted font-mono">{project.year}</span>
                            </div>

                            {/* Hover overlay */}
                            <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-300" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
