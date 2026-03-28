"use client";

import GoldAnimation from "@/components/3d/GoldAnimation";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* Background Image with Overlay */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: "url('/assets/top-view-gunny-sack-with-gold-ore.webp')" }}
            >
                {/* Dark overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
                {/* Subtle pattern overlay */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black/20 to-black/40" />
            </div>

            {/* Gold Nugget Animation (subtle, layered on top) */}
            <GoldAnimation />

            {/* Content Overlay */}
            <div className="relative z-10 container mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6"
                >
                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white max-w-4xl mx-auto drop-shadow-2xl">
                        Precision Geological Intelligence for{" "}
                        <span className="text-[#D4AF37] drop-shadow-lg">Mineral Exploration</span> in
                        Zimbabwe
                    </h1>

                    <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto drop-shadow-lg">
                        Advanced exploration, AI-driven data analysis, and high-accuracy mineral targeting using state-of-the-art technology.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                        <Button
                            size="lg"
                            className="bg-[#D4AF37] hover:bg-[#B5952F] text-black font-semibold shadow-xl"
                            onClick={() => {
                                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                        >
                            Request Survey
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="border-white/80 text-white hover:bg-white/10 backdrop-blur-sm shadow-xl"
                            onClick={() => {
                                document.getElementById('technology')?.scrollIntoView({ behavior: 'smooth' });
                            }}
                        >
                            View Capabilities
                        </Button>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                >
                    <ArrowDown className="h-8 w-8 text-white/80" />
                </motion.div>
            </motion.div>
        </section>
    );
}
