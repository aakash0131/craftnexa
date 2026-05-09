"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const services = [
    {
        number: "01",
        title: "Digital",
        tagline: "Build. Design. Ship.",
        description:
            "From concept to launch, we craft digital products that perform. Whether it's a sleek UI, a powerful web app, a mobile experience, or a full e-commerce platform — we build it right.",
        items: [
            "UI/UX Design",
            "Web Development",
            "Mobile App Development",
            "E-commerce Websites",
            "Software Development",
        ],
        color: "text-blue-400",
    },
    {
        number: "02",
        title: "Marketing",
        tagline: "Reach. Convert. Grow.",
        description:
            "We drive real results through data-driven marketing strategies. From organic social to high-ROI paid campaigns, we put your brand in front of the right audience.",
        items: [
            "Social Media Marketing",
            "Performance Marketing",
            "Content Marketing",
            "Google Ads",
            "Meta Ads",
        ],
        color: "text-green-400",
    },
    {
        number: "03",
        title: "3D & Design",
        tagline: "Visualize. Model. Inspire.",
        description:
            "We turn concepts into stunning three-dimensional realities. From interior spaces to anamorphic billboards, our 3D team creates visuals that stop people in their tracks.",
        items: [
            "Interior Designing",
            "Exterior Designing",
            "Character Modeling",
            "Product Modeling",
            "3D Anamorphic",
        ],
        color: "text-purple-400",
    },
    {
        number: "04",
        title: "Production House",
        tagline: "Shoot. Edit. Captivate.",
        description:
            "We produce cinematic content that tells your story. From brand films to product shoots and ad campaigns, our production team delivers visuals that command attention.",
        items: [
            "Videography",
            "Short Films",
            "Ad Shoots",
            "Product Photography & Shoots",
        ],
        color: "text-orange-400",
    },
];

export default function Services() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="services" className="py-28 px-6 border-t border-bg-border">
            <div className="max-w-7xl mx-auto">
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-sm font-semibold text-primary uppercase tracking-widest mb-4"
                >
                    What We Offer
                </motion.p>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-4xl sm:text-5xl font-black mb-4 tracking-tight"
                >
                    From discovery to delivery
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-text-muted text-lg max-w-2xl mb-16"
                >
                    …and everything in between. Four verticals, one agency, zero compromise.
                </motion.p>

                <div className="flex flex-col divide-y divide-bg-border border border-bg-border rounded-2xl overflow-hidden">
                    {services.map((svc, i) => (
                        <div key={i}>
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="w-full flex items-center justify-between px-8 py-7 text-left hover:bg-bg-card transition-colors duration-200 group"
                            >
                                <div className="flex items-center gap-6">
                                    <span className="text-sm text-text-muted font-mono">{svc.number}</span>
                                    <span className="text-2xl sm:text-3xl font-bold group-hover:text-primary transition-colors duration-200">
                                        {svc.title}
                                    </span>
                                    <span className={`hidden sm:block text-sm font-medium ${svc.color}`}>
                                        {svc.tagline}
                                    </span>
                                </div>
                                <motion.span
                                    animate={{ rotate: openIndex === i ? 45 : 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="text-2xl text-text-muted"
                                >
                                    +
                                </motion.span>
                            </button>

                            <AnimatePresence>
                                {openIndex === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-8 pb-8 pt-2 grid md:grid-cols-2 gap-8 bg-bg-card">
                                            <p className="text-text-muted leading-relaxed">{svc.description}</p>
                                            <ul className="flex flex-col gap-3">
                                                {svc.items.map((item, j) => (
                                                    <li key={j} className="flex items-center gap-3 text-sm">
                                                        <span className={`w-1.5 h-1.5 rounded-full ${svc.color.replace("text-", "bg-")}`} />
                                                        <span className="text-white">{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
