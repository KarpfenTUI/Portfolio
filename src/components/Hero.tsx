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
        <section id="home" className="pt-24 pb-10 md:pt-32 md:pb-12 flex items-center justify-center relative overflow-hidden">
            {/* Background Elements */}
            {/* Background Elements moved to App.tsx for seamless transition */}

            <div className="container mx-auto px-6 relative z-10 h-full flex flex-col justify-center">
                <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16 max-w-7xl mx-auto">
                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="show"
                        className="flex-1 text-left lg:max-w-[60%]"
                    >
                        <motion.div variants={item} className="overflow-hidden mb-4">
                            <h2 className="text-accent font-medium text-lg md:text-xl tracking-widest uppercase">
                                Portfolio 2025
                            </h2>
                        </motion.div>

                        <motion.div variants={item} className="overflow-hidden">
                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.9] mb-8 text-text whitespace-nowrap">
                                {personal.name}
                            </h1>
                        </motion.div>

                        <motion.div variants={item} className="overflow-hidden mb-12">
                            <p className="text-xl md:text-2xl text-muted font-light max-w-2xl leading-relaxed">
                                {personal.title} {personal.tagline}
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

                    <motion.div
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.5, type: "spring" }}
                        className="flex-1 flex justify-center lg:justify-end items-center"
                    >
                        <div className="relative w-64 h-64 md:w-[400px] md:h-[400px] lg:w-[500px] lg:h-[500px] rounded-full overflow-hidden border-4 border-accent/20 shadow-2xl">
                            <img
                                src={contentData.about.image}
                                alt={personal.name}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-accent/10 mix-blend-overlay"></div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
