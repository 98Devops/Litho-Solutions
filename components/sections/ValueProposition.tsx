"use client";

import { motion } from "framer-motion";
import { TrendingUp, Clock, Calendar } from "lucide-react";

export default function ValueProposition() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6 text-[#4A3C31]">Why Choice Litho?</h2>
                    <p className="text-lg text-litho-gray mb-8">
                        We reduce the risk in mineral exploration by providing higher accuracy data, faster.
                        Stop drilling blind and start targeting with precision.
                    </p>

                    <div className="space-y-6">
                        <div className="flex gap-4">
                            <div className="bg-emerald-100 p-3 rounded-lg h-fit">
                                <TrendingUp className="h-6 w-6 text-emerald-600" />
                            </div>
                            <div>
                                <h4 className="font-bold text-litho-dark text-lg">30% Reduction in Blind Drilling</h4>
                                <p className="text-sm text-litho-gray">Save thousands in wasted drilling costs by targeting anomalies first.</p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="bg-blue-100 p-3 rounded-lg h-fit">
                                <Clock className="h-6 w-6 text-blue-600" />
                            </div>
                            <div>
                                <h4 className="font-bold text-litho-dark text-lg">Faster Viability Assessment</h4>
                                <p className="text-sm text-litho-gray">Get decision-ready data in days, not months.</p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="bg-orange-100 p-3 rounded-lg h-fit">
                                <Calendar className="h-6 w-6 text-orange-600" />
                            </div>
                            <div>
                                <h4 className="font-bold text-litho-dark text-lg">Daily Field Snapshots</h4>
                                <p className="text-sm text-litho-gray">Stay informed with daily progress reports from the field.</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="bg-litho-cream rounded-2xl p-8 border border-stone-100 relative overflow-hidden"
                >
                    {/* Abstract Graph Visual */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none">
                        <svg width="100%" height="100%">
                            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="black" strokeWidth="1" />
                            </pattern>
                            <rect width="100%" height="100%" fill="url(#grid)" />
                        </svg>
                    </div>

                    <div className="relative z-10 text-center">
                        <h3 className="text-2xl font-bold text-[#4A3C31] mb-6">Exploration Efficiency</h3>
                        {/* Simple CSS-only bar chart representation */}
                        <div className="flex items-end justify-center gap-4 h-64 w-full px-4">
                            <div className="w-16 bg-gray-300 rounded-t-lg h-[40%] relative group">
                                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-gray-500">Traditional</span>
                            </div>
                            <div className="w-16 bg-[#D4AF37] rounded-t-lg h-[85%] relative group shadow-lg">
                                <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-[#4A3C31]">Litho</span>
                            </div>
                        </div>
                        <p className="mt-4 text-sm text-litho-gray">Litho Solution delivers significantly higher data density and accuracy.</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
