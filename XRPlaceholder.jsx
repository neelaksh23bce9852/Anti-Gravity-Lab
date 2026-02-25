import React from 'react';
import { motion } from 'framer-motion';
import { Tablet } from 'lucide-react';

const XRPlaceholder = () => {
    return (
        <section id="xr" className="py-32 flex flex-col items-center justify-center bg-cosmic-dark relative">
            <div className="absolute inset-0 bg-gradient-to-b from-black via-cosmic-dark to-black opacity-50" />

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="glass-morphism p-12 rounded-3xl flex flex-col items-center max-w-2xl text-center relative z-10 mx-4"
            >
                <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center mb-6 shadow-[0_0_50px_rgba(255,255,255,0.05)] text-neon-blue">
                    <Tablet size={40} />
                </div>
                <h2 className="text-3xl font-bold mb-4">Meta Quest Integration</h2>
                <p className="text-gray-400 mb-8 leading-relaxed">
                    The future of mixed reality physics is almost here. We are currently architecting the stylus interaction layer for Logitech MX Ink to deliver the most precise gravitational simulation ever made in XR.
                </p>
                <div className="px-6 py-2 rounded-full border border-neon-blue/20 text-neon-blue text-xs font-bold tracking-widest uppercase animate-pulse">
                    Coming Soon to WebXR
                </div>
            </motion.div>
        </section>
    );
};

export default XRPlaceholder;
