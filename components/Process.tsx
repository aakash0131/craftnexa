"use client";

import { motion } from "framer-motion";

const steps = [
    {
        number: "01",
        title: "Discovery",
        description:
            "We start by understanding your goals, audience, and vision through a focused strategy session. No assumptions — just deep listening.",
    },
    {
        number: "02",
        title: "Strategy & Design",
        description:
            "We map out the project scope, define deliverables, and create wireframes or concepts that align with your brand before writing a single line of code.",
    },
    {
        number: "03",
        title: "Build & Produce",
        description:
            "Our team executes with precision — developing, designing, filming, or modeling based on the agreed blueprint. You get regular updates and reviews.",
    },
    {
        number: "04",
        title: "Launch & Grow",
        description:
            "We deliver, deploy, and support. Post-launch, we can continue with marketing, iterations, or scaling — whatever keeps your growth moving.",
    },
];

export default function Process() {
    return (
        <section id="process" className="py-28 px-6 border-t border-bg-border">
            <div className="max-w-7xl mx-auto">
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-sm font-semibold text-primary uppercase tracking-widest mb-4"
                >
                    How We Work
                </motion.p>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-4xl sm:text-5xl font-black mb-4 tracking-tight"
                >
                    Our Process
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-text-muted text-lg max-w-2xl mb-16"
                >
                    A clear, collaborative process that keeps you in control every step of the way.
                </motion.p>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {steps.map((step, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="bg-bg-card border border-bg-border rounded-2xl p-8 flex flex-col gap-4 group hover:border-primary/40 transition-colors duration-300"
                        >
                            <span className="text-4xl font-black text-primary/30 group-hover:text-primary/60 transition-colors duration-300 font-mono">
                                {step.number}
                            </span>
                            <h3 className="text-xl font-bold text-white">{step.title}</h3>
                            <p className="text-sm text-text-muted leading-relaxed">{step.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
