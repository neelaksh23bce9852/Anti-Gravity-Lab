import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Stars, Float, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

const Planet = () => {
    const planetRef = useRef();

    useFrame((state) => {
        planetRef.current.rotation.y += 0.005;
    });

    return (
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
            <mesh ref={planetRef}>
                <sphereGeometry args={[2, 64, 64]} />
                <MeshDistortMaterial
                    color="#1e293b"
                    emissive="#00f2ff"
                    emissiveIntensity={0.5}
                    distort={0.4}
                    speed={2}
                    roughness={0.2}
                    metalness={1}
                />
            </mesh>
        </Float>
    );
};

const Particles = ({ count = 500 }) => {
    const points = useMemo(() => {
        const p = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const theta = THREE.MathUtils.randFloatSpread(360);
            const phi = THREE.MathUtils.randFloatSpread(360);
            const distance = 4 + Math.random() * 2;

            p[i * 3] = distance * Math.sin(theta) * Math.cos(phi);
            p[i * 3 + 1] = distance * Math.sin(theta) * Math.sin(phi);
            p[i * 3 + 2] = distance * Math.cos(theta);
        }
        return p;
    }, [count]);

    const ref = useRef();
    useFrame((state) => {
        ref.current.rotation.y += 0.001;
        ref.current.rotation.x += 0.0005;
    });

    return (
        <points ref={ref}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={points.length / 3}
                    array={points}
                    itemSize={3}
                />
            </bufferGeometry>
            <PointMaterial
                transparent
                color="#00f2ff"
                size={0.05}
                sizeAttenuation={true}
                depthWrite={false}
            />
        </points>
    );
};

const GravityScene = () => {
    return (
        <div id="simulation" className="h-screen w-full bg-black relative">
            <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
                <color attach="background" args={['#000']} />
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={2} color="#00f2ff" />
                <pointLight position={[-10, -10, -10]} intensity={1} color="#9d00ff" />

                <Planet />
                <Particles />

                <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
            </Canvas>

            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 text-xs tracking-[0.5em] uppercase pointer-events-none">
                Drag to explore the nexus
            </div>
        </div>
    );
};

export default GravityScene;
