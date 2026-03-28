"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh, Color } from "three";

export default function Terrain() {
    const meshRef = useRef<Mesh>(null);

    // Generate height data
    const { positions, colors } = useMemo(() => {
        const size = 128;
        const count = size * size;
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);

        // Simple noise-like generation
        for (let i = 0; i < size; i++) {
            for (let j = 0; j < size; j++) {
                const index = (i * size + j) * 3;
                const x = (i / size - 0.5) * 20;
                const z = (j / size - 0.5) * 20;
                // Create some terrain-like waves
                const y = Math.sin(x * 0.5) * Math.cos(z * 0.5) * 1.5 +
                    Math.sin(x * 1.5 + z * 0.8) * 0.5;

                positions[index] = x;
                positions[index + 1] = y;
                positions[index + 2] = z;

                // Coloring based on height
                const color = new Color();
                if (y > 1.2) color.setHex(0xD4AF37); // Gold peaks
                else if (y > 0.5) color.setHex(0x5C4D3D); // Brown mid
                else color.setHex(0x2E2E2E); // Dark base

                colors[index] = color.r;
                colors[index + 1] = color.g;
                colors[index + 2] = color.b;
            }
        }
        return { positions, colors };
    }, []);

    useFrame((state, delta) => {
        if (meshRef.current) {
            meshRef.current.rotation.y += delta * 0.05; // Slow rotation
        }
    });

    return (
        <points ref={meshRef} rotation={[-Math.PI / 4, 0, 0]}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    args={[positions, 3]}
                />
                <bufferAttribute
                    attach="attributes-color"
                    args={[colors, 3]}
                />
            </bufferGeometry>
            <pointsMaterial
                size={0.08}
                vertexColors
                transparent
                opacity={0.8}
                sizeAttenuation
            />
        </points>
    );
}
