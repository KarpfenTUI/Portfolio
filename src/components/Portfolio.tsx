import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import contentData from '../data/content.json';

const Portfolio: React.FC = () => {
    const { portfolio } = contentData;

    return (
        <section id="portfolio" className="py-32 bg-primary relative">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-24"
                >
                    <h2 className="text-5xl md:text-7xl font-bold mb-6 text-text">Selected Work</h2>
                    <div className="w-full h-[1px] bg-white/10"></div>
                </motion.div>

                <div className="space-y-32">
                    {portfolio.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 100 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
                            className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
                        >
                            {/* Image Side */}
                            <div className="w-full lg:w-3/5 group cursor-none">
                                <div className="relative overflow-hidden rounded-2xl aspect-video shadow-2xl">
                                    <div className="absolute inset-0 bg-accent/20 mix-blend-overlay z-10 group-hover:opacity-0 transition-opacity duration-500"></div>
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                                    />
                                </div>
                            </div>

                            {/* Content Side */}
                            <div className="w-full lg:w-2/5 space-y-6">
                                <div className="flex flex-wrap gap-3">
                                    {project.tags.map((tag, i) => (
                                        <span key={i} className="px-3 py-1 text-xs font-bold uppercase tracking-wider border border-white/20 rounded-full text-muted">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <h3 className="text-4xl font-bold text-text">{project.title}</h3>
                                <p className="text-lg text-muted leading-relaxed">
                                    {project.description}
                                </p>
                                <div className="flex gap-6 pt-4">
                                    <a
                                        href={project.links.github}
                                        className="flex items-center gap-2 text-text hover:text-accent transition-colors group"
                                    >
                                        <FaGithub className="text-xl" />
                                        <span className="font-medium relative">
                                            Code
                                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
                                        </span>
                                    </a>
                                    <a
                                        href={project.links.demo}
                                        className="flex items-center gap-2 text-text hover:text-accent transition-colors group"
                                    >
                                        <FaExternalLinkAlt className="text-lg" />
                                        <span className="font-medium relative">
                                            Live Demo
                                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-full"></span>
                                        </span>
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
