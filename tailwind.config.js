/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'cosmic-dark': '#020617',
                'neon-blue': '#00f2ff',
                'neon-purple': '#9d00ff',
            },
            animation: {
                'glow-pulse': 'glow 2s ease-in-out infinite',
            },
            keyframes: {
                glow: {
                    '0%, 100%': { opacity: 1, textShadow: '0 0 20px #00f2ff' },
                    '50%': { opacity: 0.8, textShadow: '0 0 10px #00f2ff' },
                }
            }
        },
    },
    plugins: [],
}
