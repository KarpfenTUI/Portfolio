import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';
import contentData from '../data/content.json';

const Contact: React.FC = () => {
    const { contact, personal } = contentData;
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const subject = `Portfolio Contact from ${formData.name}`;
        const body = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0A%0D%0A${formData.message}`;
        window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <section id="contact" className="py-20">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
                    <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-6"></div>
                    <p className="text-muted max-w-xl mx-auto">{contact.message}</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-12 max-w-5xl mx-auto">
                    {/* Contact Info & Socials */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:w-1/3 space-y-8"
                    >
                        <div className="bg-secondary p-8 rounded-xl">
                            <h3 className="text-xl font-bold mb-6">Connect with me</h3>
                            <div className="space-y-6">
                                <a
                                    href={`mailto:${personal.email}`}
                                    className="flex items-center gap-4 text-muted hover:text-accent transition-colors"
                                >
                                    <FaEnvelope className="text-xl" />
                                    <span>{personal.email}</span>
                                </a>
                                <div className="flex gap-4 pt-4">
                                    <a
                                        href={personal.socials.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-3 bg-primary rounded-full hover:bg-accent hover:text-white transition-all"
                                    >
                                        <FaGithub size={20} />
                                    </a>
                                    <a
                                        href={personal.socials.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-3 bg-primary rounded-full hover:bg-accent hover:text-white transition-all"
                                    >
                                        <FaLinkedin size={20} />
                                    </a>
                                    <a
                                        href={personal.socials.twitter}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-3 bg-primary rounded-full hover:bg-accent hover:text-white transition-all"
                                    >
                                        <FaTwitter size={20} />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="lg:w-2/3"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-muted mb-2">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-secondary border border-gray-700 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                                        placeholder="Your Name"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-muted mb-2">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-secondary border border-gray-700 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                                        placeholder="your@email.com"
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-muted mb-2">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    required
                                    rows={6}
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-secondary border border-gray-700 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all resize-none"
                                    placeholder="How can I help you?"
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full md:w-auto px-8 py-3 bg-accent text-white font-medium rounded-lg hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/25"
                            >
                                Send Message
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
