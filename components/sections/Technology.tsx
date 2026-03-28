"use client";

import { motion } from "framer-motion";
import { Gauge, Zap, Crosshair, Radar } from "lucide-react";
import Image from "next/image";

const capabilities = [
    { label: "Deep Penetration", value: "120m", icon: Gauge, description: "Underground detection" },
    { label: "Extensive Range", value: "4,000m", icon: Crosshair, description: "Wide area coverage" },
    { label: "Faster Processing", value: "40%", icon: Zap, description: "AI-driven analysis" },
    { label: "Broad Reconnaissance", value: "✓", icon: Radar, description: "Long-range locator" },
];

export default function Technology() {
    return (
        <section id="technology" className="py-24 bg-white text-litho-dark overflow-hidden">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold text-[#4A3C31] mb-4">
                        Advanced <span className="text-[#D4AF37]">Technology</span>
                    </h2>
                    <p className="text-xl text-litho-gray max-w-3xl mx-auto">
                        New to the game: The Titan 500 and DJI Drone are some of the cutting-edge tools we deploy for unparalleled data accuracy.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div>
                            <h3 className="text-2xl font-bold text-[#4A3C31] mb-4">Capabilities</h3>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <span className="h-2 w-2 bg-[#D4AF37] rounded-full mt-2" />
                                    <div>
                                        <span className="font-semibold text-litho-dark">Broad Reconnaissance:</span>
                                        <span className="text-litho-gray"> Functions as a long-range locator to identify potential deposits across vast areas before excavation.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="h-2 w-2 bg-[#D4AF37] rounded-full mt-2" />
                                    <div>
                                        <span className="font-semibold text-litho-dark">Deep Penetration:</span>
                                        <span className="text-litho-gray"> Up to 120 meters underground detection capability.</span>
                                    </div>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="h-2 w-2 bg-[#D4AF37] rounded-full mt-2" />
                                    <div>
                                        <span className="font-semibold text-litho-dark">Extensive Range:</span>
                                        <span className="text-litho-gray"> Up to 4,000 meters wide range coverage.</span>
                                    </div>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-2xl font-bold text-[#4A3C31] mb-4">Equipment Suite</h3>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-3">
                                    <span className="h-2 w-2 bg-[#D4AF37] rounded-full" />
                                    <span className="font-semibold text-litho-dark">Titan 500 Survey Systems</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="h-2 w-2 bg-[#D4AF37] rounded-full" />
                                    <span className="font-semibold text-litho-dark">DJI Heavy-Lift LiDAR Drones</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="h-2 w-2 bg-[#D4AF37] rounded-full" />
                                    <span className="font-semibold text-litho-dark">Proprietary AI-Driven Inversion Software</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="h-2 w-2 bg-[#D4AF37] rounded-full" />
                                    <span className="font-semibold text-litho-dark">Hyper-Spectral Data Fusion</span>
                                </li>
                            </ul>
                        </div>
                    </motion.div>

                    {/* Technology Images */}
                    <div className="grid grid-cols-1 gap-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="relative h-64 rounded-xl overflow-hidden shadow-lg"
                        >
                            <Image
                                src="/assets/tech assets.webp"
                                alt="Litho Solution Technology Equipment"
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                                loading="lazy"
                            />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 }}
                            className="relative h-64 rounded-xl overflow-hidden shadow-lg bg-gray-100"
                        >
                            <Image
                                src="/assets/tech assets 2.webp"
                                alt="Field Operations Technology"
                                fill
                                className="object-contain"
                                sizes="(max-width: 768px) 100vw, 50vw"
                                loading="lazy"
                            />
                        </motion.div>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {capabilities.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-litho-cream p-6 rounded-xl border border-stone-200 text-center hover:shadow-md transition-shadow"
                        >
                            <stat.icon className="h-8 w-8 mx-auto mb-3 text-[#4A3C31]" />
                            <div className="text-3xl font-bold text-[#D4AF37] mb-1">{stat.value}</div>
                            <div className="text-sm font-semibold text-litho-dark mb-1">{stat.label}</div>
                            <div className="text-xs text-litho-gray">{stat.description}</div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
