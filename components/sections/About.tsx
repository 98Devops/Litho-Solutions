"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function About() {
    const highlights = [
        "Over 50 gold exploration programs completed",
        "20 lithium brine surveys across Mashonaland mining corridor",
        "Competent Persons certified under JORC & NI 43-101 standards",
        "Proprietary AI-driven inversion software - 40% faster processing",
        "Zero-Harm safety record over 500,000 field hours",
        "ISO-certified encrypted servers for data security",
    ];

    return (
        <section id="about" className="py-24 bg-white text-litho-dark">
            <div className="container mx-auto px-4">
                {/* Main Intro */}
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-6 text-[#4A3C31]"
                    >
                        Litho Solution
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-litho-gray max-w-4xl mx-auto leading-relaxed"
                    >
                        A geological consultancy based in Harare that provides specialised geological services for mineral exploration in Zimbabwe.
                        We combine traditional geological expertise with cutting-edge AI and remote sensing technology to deliver precision intelligence for investors and mining companies.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3 className="text-2xl font-bold mb-6 text-[#4A3C31]">
                            Proven Track Record & Expertise
                        </h3>
                        <div className="space-y-4">
                            {highlights.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex items-start space-x-3"
                                >
                                    <CheckCircle2 className="h-5 w-5 text-[#D4AF37] mt-0.5 flex-shrink-0" />
                                    <span className="text-litho-gray">{item}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Team Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl"
                    >
                        <Image
                            src="/assets/THE TEAM ASSETS.webp"
                            alt="Litho Solution Team in the Field"
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                            loading="lazy"
                        />
                        {/* Subtle overlay for depth */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#4A3C31]/30 to-transparent pointer-events-none" />
                    </motion.div>
                </div>

                {/* Additional Value Props */}
                <div className="grid md:grid-cols-3 gap-8 mt-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-litho-cream p-6 rounded-xl"
                    >
                        <h4 className="text-lg font-bold text-[#4A3C31] mb-3">Data Integrity & Safety</h4>
                        <p className="text-sm text-litho-gray">
                            MSHA/OSHA compliant operations with ISO-certified encrypted servers.
                            Multi-stage verification ensures your data is bankable for investors.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="bg-litho-cream p-6 rounded-xl"
                    >
                        <h4 className="text-lg font-bold text-[#4A3C31] mb-3">Environmental Stewardship</h4>
                        <p className="text-sm text-litho-gray">
                            Low-impact survey methods like airborne geophysics minimize ground disturbance
                            and simplify your permitting process.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="bg-litho-cream p-6 rounded-xl"
                    >
                        <h4 className="text-lg font-bold text-[#4A3C31] mb-3">Local Expertise</h4>
                        <p className="text-sm text-litho-gray">
                            Specialized in remote-sensing logistics across diverse environments in Zimbabwe,
                            with deep knowledge of the Mashonaland mining corridor.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
