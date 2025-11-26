import React from 'react';
import { motion } from 'framer-motion';
import contentData from '../data/content.json';

const About: React.FC = () => {
    const { about } = contentData;

    return (
        <section id="about" className="py-20 bg-secondary/30">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col md:flex-row items-center gap-12"
                >
                    <div className="w-full md:w-1/2 flex justify-center">
                        <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-2xl border-4 border-accent/20">
                            <img
                                src={about.image}
                                alt="Profile"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-accent/10 mix-blend-overlay"></div>
                        </div>
                    </div>
                    <div className="w-full md:w-1/2">
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
                            About <span className="text-accent">Me</span>
                        </h2>
                        <p className="text-lg text-muted leading-relaxed mb-6">
                            {about.bio}
                        </p>
                        <div className="flex gap-4">
                            {/* Optional stats or additional info could go here */}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
