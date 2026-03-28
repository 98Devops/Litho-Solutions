"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useState, useEffect, useMemo } from "react";

export default function GoldAnimation() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        // eslint-disable-next-line
        setMounted(true);
    }, []);

    // Create multiple floating gold nuggets with fixed seed for consistency
    const nuggets = useMemo(() => {
        return Array.from({ length: 15 }, (_, i) => ({
            id: i,
            x: (i * 37) % 100, // Pseudo-random but deterministic
            y: (i * 53) % 100,
            size: 10 + ((i * 7) % 20),
            delay: (i * 0.3) % 2,
            duration: 4 + ((i * 0.5) % 3),
        }));
    }, []);

    if (!mounted) {
        return null; // Prevent SSR rendering
    }

    return (
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-20">
            {nuggets.map((nugget) => (
                <motion.div
                    key={nugget.id}
                    className="absolute"
                    style={{
                        left: `${nugget.x}%`,
                        top: `${nugget.y}%`,
                    }}
                    animate={{
                        y: [0, -30, 0],
                        opacity: [0.3, 0.7, 0.3],
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        duration: nugget.duration,
                        repeat: Infinity,
                        delay: nugget.delay,
                        ease: "easeInOut",
                    }}
                >
                    <Sparkles
                        className="text-[#D4AF37]"
                        style={{
                            width: nugget.size,
                            height: nugget.size,
                            filter: "drop-shadow(0 0 8px rgba(212, 175, 55, 0.6))",
                        }}
                    />
                </motion.div>
            ))}

            {/* Subtle shimmer effect */}
            <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent"
                animate={{
                    x: ["-100%", "100%"],
                }}
                transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "linear",
                }}
            />
        </div>
    );
}
