"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const serviceOptions = [
    "UI/UX Design",
    "Web Development",
    "Mobile App Development",
    "E-commerce Website",
    "Software Development",
    "Social Media Marketing",
    "Performance Marketing",
    "Google Ads",
    "Meta Ads",
    "Interior Designing",
    "Exterior Designing",
    "3D Modeling / Visualization",
    "3D Anamorphic",
    "Videography",
    "Short Film",
    "Ad Shoot",
    "Product Shoot",
    "Other",
];

type FormState = "idle" | "loading" | "success" | "error";

export default function Contact() {
    const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });
    const [status, setStatus] = useState<FormState>("idle");

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            if (res.ok) {
                setStatus("success");
                setForm({ name: "", email: "", service: "", message: "" });
            } else {
                setStatus("error");
            }
        } catch {
            setStatus("error");
        }
    };

    return (
        <section id="contact" className="py-28 px-6 border-t border-bg-border">
            <div className="max-w-7xl mx-auto">
                {/* Bold CTA heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-4">
                        Contact
                    </p>
                    <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] mb-4">
                        Let&apos;s build something{" "}
                        <span className="text-primary">great</span> together.
                    </h2>
                    <p className="text-text-muted text-lg max-w-xl">
                        Open to conversations, collaborations, and creative challenges. Tell us what you need.
                    </p>
                </motion.div>

                <motion.form
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    onSubmit={handleSubmit}
                    className="grid md:grid-cols-2 gap-5 max-w-4xl"
                >
                    {/* Name */}
                    <div className="flex flex-col gap-2">
                        <label className="text-sm text-text-muted" htmlFor="name">
                            Name
                        </label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Your full name"
                            className="bg-bg-card border border-bg-border rounded-xl px-4 py-3.5 text-white placeholder-text-muted text-sm focus:outline-none focus:border-primary transition-colors duration-200"
                        />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2">
                        <label className="text-sm text-text-muted" htmlFor="email">
                            Email
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            value={form.email}
                            onChange={handleChange}
                            placeholder="your@email.com"
                            className="bg-bg-card border border-bg-border rounded-xl px-4 py-3.5 text-white placeholder-text-muted text-sm focus:outline-none focus:border-primary transition-colors duration-200"
                        />
                    </div>

                    {/* Service */}
                    <div className="flex flex-col gap-2 md:col-span-2">
                        <label className="text-sm text-text-muted" htmlFor="service">
                            Service Interested In
                        </label>
                        <select
                            id="service"
                            name="service"
                            required
                            value={form.service}
                            onChange={handleChange}
                            className="bg-bg-card border border-bg-border rounded-xl px-4 py-3.5 text-white text-sm focus:outline-none focus:border-primary transition-colors duration-200 appearance-none"
                        >
                            <option value="" disabled>
                                Select a service
                            </option>
                            {serviceOptions.map((opt) => (
                                <option key={opt} value={opt}>
                                    {opt}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-2 md:col-span-2">
                        <label className="text-sm text-text-muted" htmlFor="message">
                            Message
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            rows={5}
                            required
                            value={form.message}
                            onChange={handleChange}
                            placeholder="Tell us about your project..."
                            className="bg-bg-card border border-bg-border rounded-xl px-4 py-3.5 text-white placeholder-text-muted text-sm focus:outline-none focus:border-primary transition-colors duration-200 resize-none"
                        />
                    </div>

                    {/* Submit */}
                    <div className="md:col-span-2">
                        <button
                            type="submit"
                            disabled={status === "loading"}
                            className="inline-flex items-center gap-2 bg-primary text-bg-dark font-bold px-8 py-4 rounded-full text-base hover:bg-yellow-400 transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {status === "loading" ? "Sending…" : "Send Message"}
                            {status !== "loading" && (
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                    <path
                                        d="M3 8h10M9 4l4 4-4 4"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            )}
                        </button>

                        {status === "success" && (
                            <p className="mt-4 text-green-400 text-sm">
                                Message sent! We&apos;ll get back to you shortly.
                            </p>
                        )}
                        {status === "error" && (
                            <p className="mt-4 text-red-400 text-sm">
                                Something went wrong. Please try again or email us directly.
                            </p>
                        )}
                    </div>
                </motion.form>
            </div>
        </section>
    );
}
