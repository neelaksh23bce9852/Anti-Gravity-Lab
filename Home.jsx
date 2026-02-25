import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import GravityScene from '../components/GravityScene';
import XRPlaceholder from '../components/XRPlaceholder';
import { Zap, Globe, Cpu } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, desc, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.8 }}
        viewport={{ once: true }}
        className="p-8 rounded-3xl glass-morphism hover:border-white/20 transition-all group"
    >
        <div className="w-12 h-12 rounded-xl bg-neon-blue/10 flex items-center justify-center mb-6 text-neon-blue group-hover:scale-110 transition-transform">
            <Icon size={24} />
        </div>
        <h3 className="text-xl font-bold mb-4">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
    </motion.div>
);

const Home = () => {
    return (
        <div className="bg-black text-white">
            <Navbar />
            <HeroSection />
            <GravityScene />

            {/* Pitch Section */}
            <section className="py-32 px-8 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Why AntiGravity Lab?</h2>
                    <p className="text-gray-500 max-w-2xl mx-auto uppercase tracking-widest text-xs">Redefining How We Experience Physics</p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    <FeatureCard
                        icon={Zap}
                        title="Interactive Gravity Control"
                        desc="Manipulate planetary mass and gravitational constants in real-time with a custom physics engine designed for low-latency response."
                        delay={0.1}
                    />
                    <FeatureCard
                        icon={Globe}
                        title="Mixed Reality Ready"
                        desc="Built on WebXR standards, ready to blend with your real-world environment via Meta Quest Passthrough and high-fidelity depth sensing."
                        delay={0.2}
                    />
                    <FeatureCard
                        icon={Cpu}
                        title="Educational Physics Engine"
                        desc="Experience NASA-grade orbital mechanics through a cinematic lens, making complex scientific concepts intuitive and awe-inspiring."
                        delay={0.3}
                    />
                </div>
            </section>

            <XRPlaceholder />

            {/* Footer */}
            <footer className="py-12 border-t border-white/5 text-center text-gray-600 text-[10px] tracking-[0.5em] uppercase">
                &copy; 2026 AntiGravity Lab – All Rights Reserved
            </footer>
        </div>
    );
};

export default Home;
