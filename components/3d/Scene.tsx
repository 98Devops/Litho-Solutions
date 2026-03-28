"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { Environment } from "@react-three/drei";
import Terrain from "./Terrain";

export default function Scene() {
    return (
        <div className="absolute inset-0 z-0 pointer-events-none">
            <Canvas camera={{ position: [0, 5, 12], fov: 45 }}>
                <Suspense fallback={null}>
                    <fog attach="fog" args={['#F5F5F0', 5, 20]} />
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} intensity={1} />
                    <Terrain />
                    <Environment preset="city" />
                </Suspense>
            </Canvas>
        </div>
    );
}
