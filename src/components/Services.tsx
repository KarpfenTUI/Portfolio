import React from 'react';
import { motion } from 'framer-motion';
import * as Fa from 'react-icons/fa';
import contentData from '../data/content.json';

const Services: React.FC = () => {
    const { services } = contentData;

    const getIcon = (iconName: string) => {
        const Icon = (Fa as any)[iconName];
        return Icon ? <Icon className="w-8 h-8 text-accent group-hover:text-primary transition-colors duration-300" /> : null;
    };

    return (
        <section id="services" className="py-32 bg-dark relative overflow-hidden">
            {/* Decorative background */}
            <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
                <div className="absolute top-1/4 right-0 w-[800px] h-[800px] bg-secondary/10 rounded-full blur-[100px]" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <h2 className="text-5xl font-bold mb-6">Expertise</h2>
                    <div className="w-24 h-1 bg-accent"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group p-8 bg-white/5 border border-white/10 hover:bg-accent hover:border-accent transition-all duration-500 rounded-none"
                        >
                            <div className="mb-8 p-4 bg-white/5 rounded-full w-fit group-hover:bg-white transition-colors duration-500">
                                {getIcon(service.icon)}
                            </div>
                            <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors duration-300">{service.title}</h3>
                            <p className="text-muted text-sm leading-relaxed group-hover:text-primary/80 transition-colors duration-300">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
