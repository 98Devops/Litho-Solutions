"use client";

import { motion } from "framer-motion";
import { Gem } from "lucide-react";
import Image from "next/image";

const mineralCategories = [
    {
        category: "Gold Forms",
        minerals: ["Gold Nuggets", "Gold Veins", "Ancient Buried Gold"],
    },
    {
        category: "Industrial/Precious Metals",
        minerals: ["Silver", "Platinum", "Copper", "Bronze"],
    },
    {
        category: "Rare/Strategic Metals",
        minerals: ["Coltan", "Cobalt", "Mercury", "Osmium"],
    },
    {
        category: "Diamonds",
        minerals: ["Large Diamonds", "Small Diamonds"],
    },
    {
        category: "Precious Reds/Blues",
        minerals: ["Ruby", "Sapphire", "Emerald", "Alexandrite"],
    },
    {
        category: "Semi-Precious",
        minerals: ["Amethyst", "Topaz", "Quartz", "Turquoise"],
    },
    {
        category: "Exotics",
        minerals: ["Lapis Lazuli", "Tourmaline", "Columbite", "Tanzanite"],
    },
    {
        category: "Others",
        minerals: ["Garnet", "Peridot", "Cat's Eye", "Jasper", "Opal", "Aquamarine"],
    },
];

// Flatten for grid display
// const allMinerals = mineralCategories.flatMap(cat => cat.minerals);

export default function MineralsExplored() {
    return (
        <section className="py-24 bg-[#1A1A1A] text-white relative overflow-hidden">
            {/* Subtle background glow */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-800 via-neutral-900 to-black opacity-50 pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Minerals Explored</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">Extensive experience across a wide spectrum of precious and strategic minerals.</p>
                </motion.div>

                {/* Featured Minerals Image */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative h-64 md:h-80 w-full max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl mb-12"
                >
                    <Image
                        src="/assets/minerals asset.webp"
                        alt="Mineral Samples Collection"
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 80vw"
                        loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </motion.div>

                {/* Mineral Categories */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {mineralCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-colors"
                        >
                            <h3 className="text-lg font-bold text-[#D4AF37] mb-3 flex items-center gap-2">
                                <Gem className="h-5 w-5" />
                                {category.category}
                            </h3>
                            <ul className="space-y-2">
                                {category.minerals.map((mineral, i) => (
                                    <li key={i} className="text-sm text-gray-300 flex items-center gap-2">
                                        <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full" />
                                        {mineral}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
