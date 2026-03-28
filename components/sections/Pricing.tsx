"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function Pricing() {
    const plans = [
        {
            name: "Titan 500 Survey",
            price: "$750",
            unit: "per block",
            features: [
                "Deep Penetration (120m)",
                "High Resolution Data",
                "Rapid Deployment",
                "Includes Interpretation Report",
            ],
            highlight: true,
        },
        {
            name: "Drone Survey",
            price: "$400",
            unit: "per block",
            features: [
                "LiDAR & Multispectral",
                "Topographical Mapping",
                "Surface Mineral Detection",
                "HD Aerial Imagery",
            ],
            highlight: false,
        },
    ];

    return (
        <section className="py-24 bg-litho-cream">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-[#4A3C31]">Simple, Transparent Pricing</h2>
                    <p className="text-litho-gray max-w-2xl mx-auto">Professional rates for world-class exploration data.</p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`p-8 rounded-2xl border ${plan.highlight ? 'border-[#D4AF37] bg-white shadow-xl' : 'border-gray-200 bg-white shadow-lg'} relative`}
                        >
                            {plan.highlight && (
                                <div className="absolute top-0 right-0 bg-[#D4AF37] text-black text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">
                                    POPULAR
                                </div>
                            )}
                            <h3 className="text-2xl font-bold text-[#4A3C31] mb-2">{plan.name}</h3>
                            <div className="flex items-baseline mb-6">
                                <span className="text-4xl font-bold text-litho-dark">{plan.price}</span>
                                <span className="text-litho-gray ml-2 text-sm">{plan.unit}</span>
                            </div>

                            <ul className="space-y-4 mb-8">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-3">
                                        <Check className="h-5 w-5 text-[#D4AF37]" />
                                        <span className="text-litho-gray text-sm">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full py-3 rounded-lg font-bold transition-colors ${plan.highlight ? 'bg-[#4A3C31] text-white hover:bg-[#3E3228]' : 'bg-gray-100 text-[#4A3C31] hover:bg-gray-200'}`}>
                                Request Quote
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
