"use client";

import { motion } from "framer-motion";
import { Pickaxe, Map, ScanSearch, Database, Layers, Radio, Satellite } from "lucide-react";

const services = [
    {
        title: "Exploration & Mining",
        description: "End-to-end management of exploration programs with proven results.",
        icon: Pickaxe,
    },
    {
        title: "GPS & GIS Survey",
        description: "High-precision mapping and spatial analysis for accurate targeting.",
        icon: Map,
    },
    {
        title: "Mineral Exploration Survey",
        description: "Targeted surveys for identifying high-potential mineral deposits.",
        icon: ScanSearch,
    },
    {
        title: "Volume Stockpile Calculation",
        description: "Accurate volumetric analysis for resource estimation and planning.",
        icon: Database,
    },
    {
        title: "Topographical Surveys",
        description: "Detailed land surface mapping for comprehensive site planning.",
        icon: Layers,
    },
    {
        title: "Drone LiDAR & Multispectral",
        description: "Special LiDAR, multispectral and thermal data analysis systems.",
        icon: Radio,
    },
    {
        title: "Orbital Remote Sensing",
        description: "High-resolution orbital remote sensing and hyperspectral data fusion to delineate alteration zones.",
        icon: Satellite,
    },
];

export default function Services() {
    return (
        <section id="services" className="py-24 bg-litho-cream">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-[#4A3C31]">Our Services</h2>
                    <p className="text-litho-gray max-w-2xl mx-auto text-lg">
                        Comprehensive geological solutions leveraging cutting-edge technology for modern exploration needs.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            whileHover={{ y: -5 }}
                            className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group"
                        >
                            <div className="h-14 w-14 bg-litho-cream rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#D4AF37]/20 transition-colors">
                                <service.icon className="h-7 w-7 text-[#4A3C31] group-hover:text-[#D4AF37] transition-colors" />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-litho-dark">{service.title}</h3>
                            <p className="text-litho-gray leading-relaxed">{service.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
