import React from 'react';
import { motion } from 'framer-motion';
import contentData from '../data/content.json';

const Hero: React.FC = () => {
    const { personal } = contentData;

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.5,
            }
        }
    };

    const item = {
        hidden: { y: 100, opacity: 0 },
        show: {
            y: 0,
            opacity: 1,
            transition: {
                type: "spring",
                damping: 20,
                stiffness: 100
            }
        }
    } as const;

    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="max-w-4xl"
                >
                    <motion.div variants={item} className="overflow-hidden mb-4">
                        <h2 className="text-accent font-medium text-lg md:text-xl tracking-widest uppercase">
                            Portfolio 2025
                        </h2>
                    </motion.div>

                    <motion.div variants={item} className="overflow-hidden">
                        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9] mb-8 text-text">
                            {personal.name}
                        </h1>
                    </motion.div>

                    <motion.div variants={item} className="overflow-hidden mb-12">
                        <p className="text-xl md:text-3xl text-muted font-light max-w-2xl leading-relaxed">
                            {personal.title} — {personal.tagline}
                        </p>
                    </motion.div>

                    <motion.div variants={item} className="flex flex-wrap gap-6">
                        <a
                            href="#portfolio"
                            className="group relative px-8 py-4 bg-text text-primary rounded-full font-bold text-lg overflow-hidden transition-all hover:scale-105"
                        >
                            <span className="relative z-10 group-hover:text-white transition-colors">View Work</span>
                            <div className="absolute inset-0 bg-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out" />
                        </a>
                        <a
                            href="#contact"
                            className="px-8 py-4 border border-white/20 text-text rounded-full font-medium text-lg hover:bg-white/5 transition-colors backdrop-blur-sm"
                        >
                            Get in Touch
                        </a>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
