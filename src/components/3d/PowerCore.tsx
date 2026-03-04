"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Icosahedron, MeshDistortMaterial, Float } from "@react-three/drei";
import * as THREE from "three";

function CoreShape() {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
            meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <mesh ref={meshRef} scale={1.8}>
                <icosahedronGeometry args={[1, 0]} />
                <meshStandardMaterial
                    color="#FF3B00"
                    emissive="#FF3B00"
                    emissiveIntensity={0.5}
                    wireframe
                    wireframeLinewidth={2}
                />
            </mesh>
            {/* Inner solid core */}
            <mesh>
                <sphereGeometry args={[1.2, 32, 32]} />
                <MeshDistortMaterial
                    color="#1A0500"
                    emissive="#FF1100"
                    emissiveIntensity={0.2}
                    distort={0.4}
                    speed={2}
                    roughness={0.2}
                />
            </mesh>
        </Float>
    );
}

export default function PowerCore() {
    return (
        <div className="absolute inset-0 z-0 pointer-events-none opacity-60">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 45 }}
                gl={{ antialias: true, alpha: true }}
            >
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1.5} color="#FF3B00" />
                <pointLight position={[-10, -10, -5]} intensity={1} color="#ffffff" />
                <CoreShape />
                <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
            </Canvas>
        </div>
    );
}
