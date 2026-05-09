"use client";

import { motion } from "framer-motion";

const socialLinks = [
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "Behance", href: "#" },
    { label: "Twitter / X", href: "#" },
];

const footerLinks = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
];

export default function Footer() {
    return (
        <footer className="border-t border-bg-border px-6 pt-16 pb-10">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-16"
                >
                    {/* Brand */}
                    <div>
                        <a href="#" className="flex items-center gap-1 text-3xl font-black tracking-tight mb-2">
                            <span className="text-white">craft</span>
                            <span className="text-primary">nexa</span>
                        </a>
                        <p className="text-text-muted text-sm">Your Imagination Our Creation</p>
                    </div>

                    {/* Nav links */}
                    <nav className="flex flex-wrap gap-6">
                        {footerLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-sm text-text-muted hover:text-white transition-colors duration-200"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    {/* Social links */}
                    <div className="flex gap-4">
                        {socialLinks.map((s) => (
                            <a
                                key={s.label}
                                href={s.href}
                                aria-label={s.label}
                                className="text-xs border border-bg-border rounded-full px-4 py-2 text-text-muted hover:border-primary hover:text-primary transition-colors duration-200"
                            >
                                {s.label}
                            </a>
                        ))}
                    </div>
                </motion.div>

                {/* Bottom row */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-bg-border">
                    <p className="text-xs text-text-muted">
                        © {new Date().getFullYear()} CraftNexa. All rights reserved.
                    </p>
                    <a
                        href="#"
                        className="text-xs text-text-muted hover:text-white transition-colors duration-200"
                    >
                        Back to top ↑
                    </a>
                </div>
            </div>
        </footer>
    );
}
