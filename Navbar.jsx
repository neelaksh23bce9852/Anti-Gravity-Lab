import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-6 bg-transparent">
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-2xl font-bold tracking-widest text-white flex items-center gap-2"
            >
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-neon-blue to-neon-purple animate-pulse" />
                ANTIGRAVITY <span className="text-neon-blue">LAB</span>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="hidden md:flex gap-8 text-sm font-medium tracking-widest text-gray-300"
            >
                <a href="#home" className="hover:text-neon-blue transition-colors">HOME</a>
                <a href="#simulation" className="hover:text-neon-blue transition-colors">SIMULATION</a>
                <a href="#xr" className="hover:text-neon-blue transition-colors">XR MODE</a>
            </motion.div>
        </nav>
    );
};

export default Navbar;
