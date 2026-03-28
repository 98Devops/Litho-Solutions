"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Contact() {
    return (
        <section id="contact" className="py-24 bg-[#4A3C31] text-white">
            <div className="container mx-auto px-4 text-center max-w-3xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Start Your Exploration Project</h2>
                    <p className="text-lg text-white/80 mb-4">
                        Get precision geological intelligence today. Contact our team to schedule a survey.
                    </p>
                    <p className="text-xl font-semibold text-[#D4AF37] mb-10">
                        📞 +263 78 2639925
                    </p>

                    <form className="max-w-md mx-auto space-y-4 bg-white/5 p-8 rounded-2xl backdrop-blur-sm border border-white/10">
                        <div className="grid grid-cols-2 gap-4">
                            <input
                                type="text"
                                placeholder="Name"
                                className="bg-white/10 border border-white/20 rounded-md p-3 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                            />
                            <input
                                type="email"
                                placeholder="Email"
                                className="bg-white/10 border border-white/20 rounded-md p-3 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                            />
                        </div>
                        <select className="w-full bg-white/10 border border-white/20 rounded-md p-3 text-white focus:outline-none focus:ring-2 focus:ring-[#D4AF37]">
                            <option value="" className="bg-[#4A3C31]">Select Service</option>
                            <option value="survey" className="bg-[#4A3C31]">Mineral Survey</option>
                            <option value="mining" className="bg-[#4A3C31]">Exploration & Mining</option>
                            <option value="consulting" className="bg-[#4A3C31]">Consulting</option>
                        </select>
                        <textarea
                            placeholder="Project Details"
                            rows={4}
                            className="w-full bg-white/10 border border-white/20 rounded-md p-3 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-[#D4AF37]"
                        />
                        <a
                            href="https://wa.me/263782639925?text=Hello%20Litho%20Solution%2C%20I%20would%20like%20to%20request%20a%20quote%20for%20geological%20services."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full"
                        >
                            <Button className="w-full bg-[#D4AF37] hover:bg-[#B5952F] text-black font-bold h-12">
                                Request Quote via WhatsApp
                            </Button>
                        </a>
                    </form>
                </motion.div>
            </div>
        </section>
    );
}
