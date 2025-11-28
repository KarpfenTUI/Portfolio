import React from 'react';
import { motion } from 'framer-motion';
import contentData from '../data/content.json';

const About: React.FC = () => {
    const { about } = contentData;

    const skills = [
        "React", "TypeScript", "Node.js", "Next.js", "Tailwind", "GraphQL", "Framer Motion", "Three.js"
    ];

    return (
        <section id="about" className="py-10 relative overflow-hidden">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Sleek Golden Hexagonal Grid */}
                <svg className="absolute w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="hex-grid" width="40" height="69.28" patternUnits="userSpaceOnUse" patternTransform="scale(3)">
                            <path d="M20 0L40 11.547V34.641L20 46.188L0 34.641V11.547L20 0Z" fill="none" stroke="#F59E0B" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#hex-grid)" />
                </svg>

                {/* Modern Accent Lines */}
                <div className="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-transparent via-accent/20 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col md:flex-row items-center gap-16"
                >
                    {/* Creative Visual Element: Tech Stack Grid/Cloud */}
                    <div className="w-full md:w-1/2 flex justify-center">
                        <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
                            <div className="absolute inset-0 border border-white/5 rounded-full animate-[spin_10s_linear_infinite]" />
                            <div className="absolute inset-4 border border-white/5 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                            <div className="absolute inset-12 border border-white/5 rounded-full animate-[spin_20s_linear_infinite]" />

                            <div className="grid grid-cols-2 gap-4 relative z-10">
                                {skills.slice(0, 4).map((skill, index) => (
                                    <motion.div
                                        key={skill}
                                        initial={{ opacity: 0, scale: 0.5 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: index * 0.1 }}
                                        className="bg-primary/80 backdrop-blur-sm border border-white/10 p-4 rounded-xl text-center shadow-xl"
                                    >
                                        <span className="text-accent font-mono text-sm font-bold">{skill}</span>
                                    </motion.div>
                                ))}
                            </div>
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className="w-32 h-32 bg-accent/20 rounded-full blur-2xl" />
                            </div>
                        </div>
                    </div>

                    <div className="w-full md:w-1/2">
                        <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
                            Beyond the <span className="text-accent">Code</span>
                        </h2>
                        <div className="space-y-6 text-lg text-muted leading-relaxed">
                            <p>
                                {about.bio}
                            </p>
                            <p>
                                I believe that great software is born at the intersection of logic and creativity.
                                My approach combines rigorous engineering with an artist's eye for detail.
                            </p>
                        </div>

                        <div className="mt-10 flex flex-wrap gap-3">
                            {skills.map((skill) => (
                                <span key={skill} className="px-3 py-1 bg-white/5 rounded-full text-sm text-gray-300 border border-white/10">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
