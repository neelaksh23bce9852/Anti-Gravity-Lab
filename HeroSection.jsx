import React from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
    return (
        <section id="home" className="h-screen w-full flex flex-col justify-center items-center text-center relative overflow-hidden bg-cosmic-dark">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-blue/10 rounded-full blur-[120px]" />

            <motion.h1
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="text-7xl md:text-9xl font-bold tracking-tighter text-white mb-4 z-10"
            >
                AntiGravity <span className="text-gradient">Lab</span>
            </motion.h1>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="text-gray-400 text-lg md:text-xl tracking-[0.3em] uppercase mb-12 z-10"
            >
                Control the Laws of Physics
            </motion.p>

            <motion.a
                href="#simulation"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="px-10 py-4 bg-white text-black font-bold rounded-full hover:bg-neon-blue hover:text-white transition-all duration-300 z-10 shadow-[0_0_30px_rgba(255,255,255,0.1)] uppercase tracking-wider text-sm"
            >
                Enter Simulation
            </motion.a>
        </section>
    );
};

export default HeroSection;
