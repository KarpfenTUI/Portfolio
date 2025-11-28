import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope } from 'react-icons/fa';
import contentData from '../data/content.json';
const Contact: React.FC = () => {
    const { contact, personal } = contentData;

    return (
        <section id="contact" className="py-10 flex items-center justify-center min-h-[30vh]">
            <div className="container mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-2xl mx-auto"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-8">Let's Work Together</h2>
                    <p className="text-xl text-muted mb-12 leading-relaxed">
                        {contact.message}
                    </p>

                    <a
                        href={`mailto:${personal.email}`}
                        className="inline-flex items-center gap-3 px-10 py-5 bg-accent text-white rounded-full font-bold text-xl hover:bg-amber-600 transition-all transform hover:scale-105 shadow-lg shadow-accent/25"
                    >
                        <FaEnvelope />
                        <span>Say Hello</span>
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
