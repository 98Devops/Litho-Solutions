"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const galleryItems = [
    {
        src: "/assets/KUDA ASSET 2.webp",
        title: "Field Operations",
        description: "Our team conducting advanced geological surveys in challenging terrain.",
        objectFit: "contain" as const,
    },
    {
        src: "/assets/TEAM ASSET 1.webp",
        title: "Expert Team",
        description: "Competent Persons certified under JORC & NI 43-101 standards.",
        objectFit: "contain" as const,
    },
    {
        src: "/assets/team ASSETS 2.webp",
        title: "Technology Deployment",
        description: "Deploying Titan 500 and LiDAR drones for precision data collection.",
        objectFit: "cover" as const,
    },
    {
        src: "/assets/team working asseets.webp",
        title: "On-Site Analysis",
        description: "Real-time data processing and analysis in the field.",
        objectFit: "cover" as const,
    },
    {
        src: "/assets/TEAM  ASSET 3.webp",
        title: "Survey Excellence",
        description: "Maintaining our Zero-Harm safety record across 500,000+ field hours.",
        objectFit: "cover" as const,
    },
];

export default function Gallery() {
    return (
        <section id="gallery" className="py-24 bg-litho-cream">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-[#4A3C31]">
                        Our Work in Action
                    </h2>
                    <p className="text-litho-gray max-w-2xl mx-auto text-lg">
                        Explore our field operations, technology deployment, and expert team delivering precision geological intelligence across Zimbabwe.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {galleryItems.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                        >
                            <div className={`relative h-64 w-full overflow-hidden ${item.objectFit === 'contain' ? 'bg-gray-100' : ''}`}>
                                <Image
                                    src={item.src}
                                    alt={item.title}
                                    fill
                                    className={`${item.objectFit === 'contain' ? 'object-contain' : 'object-cover'} group-hover:scale-110 transition-transform duration-500`}
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold text-[#4A3C31] mb-2">{item.title}</h3>
                                <p className="text-litho-gray text-sm">{item.description}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
