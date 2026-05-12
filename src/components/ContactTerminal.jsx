import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa6';
import { HiMail, HiDownload, HiCheck } from 'react-icons/hi';
import './ContactTerminal.css';

const ContactTerminal = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [formStatus, setFormStatus] = useState('idle'); // idle | sending | sent | error

    const socialLinks = [
        { icon: <SiGithub />, label: 'GitHub', url: 'https://github.com/Pokeguy03' },
        { icon: <FaLinkedin />, label: 'LinkedIn', url: 'https://www.linkedin.com/in/gurunath-m-24441427b' },
        { icon: <HiMail />, label: 'Email', url: 'mailto:gurunathumaha@gmail.com' }
    ];

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormStatus('sending');

        const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
        const body = encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
        );
        const mailtoLink = `mailto:gurunathumaha@gmail.com?subject=${subject}&body=${body}`;

        // Open the mail client
        window.location.href = mailtoLink;

        // Show success state after a short delay
        setTimeout(() => {
            setFormStatus('sent');
            setFormData({ name: '', email: '', message: '' });
            setTimeout(() => setFormStatus('idle'), 4000);
        }, 500);
    };

    return (
        <motion.section
            className="contact-section"
            id="contact"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            <div className="contact-content">
                <div className="section-header">
                    <h2 className="section-title gradient-text">Let's Connect</h2>
                    <div className="title-underline"></div>
                </div>

                <motion.p
                    className="contact-subtitle"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                >
                    Always open to new opportunities and collaborations.
                    Let's build something amazing together.
                </motion.p>

                <div className="social-links">
                    {socialLinks.map((link, index) => (
                        <motion.a
                            key={index}
                            href={link.url}
                            target={link.label !== 'Email' ? '_blank' : undefined}
                            rel="noopener noreferrer"
                            className="social-link neu-card"
                            whileHover={{ scale: 1.03, y: -4 }}
                            whileTap={{ scale: 0.98 }}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <span className="social-icon-wrap">
                                {link.icon}
                            </span>
                            <span className="social-label">{link.label}</span>
                        </motion.a>
                    ))}
                </div>

                {/* Contact Form */}
                <motion.form
                    className="contact-form neu-card"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                >
                    <h3 className="form-title">Send a Message</h3>
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="contact-name">Name</label>
                            <input
                                type="text"
                                id="contact-name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                placeholder="Your name"
                                autoComplete="name"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="contact-email">Email</label>
                            <input
                                type="email"
                                id="contact-email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="your@email.com"
                                autoComplete="email"
                            />
                        </div>
                    </div>
                    <div className="form-group">
                        <label htmlFor="contact-message">Message</label>
                        <textarea
                            id="contact-message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            placeholder="What would you like to talk about?"
                            rows="4"
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary form-submit-btn"
                        disabled={formStatus === 'sending'}
                    >
                        {formStatus === 'sending' ? 'Sending…' : formStatus === 'sent' ? (
                            <><HiCheck /> Sent!</>
                        ) : 'Send Message'}
                    </button>

                    <AnimatePresence>
                        {formStatus === 'sent' && (
                            <motion.p
                                className="form-success"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                            >
                                ✓ Message sent successfully! I'll get back to you soon.
                            </motion.p>
                        )}
                        {formStatus === 'error' && (
                            <motion.p
                                className="form-error"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                            >
                                Something went wrong. Please try again or email directly.
                            </motion.p>
                        )}
                    </AnimatePresence>
                </motion.form>

                <motion.div
                    className="resume-section"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                >
                    <a href="/Gurunath_M Resume.pdf" download className="btn btn-primary resume-btn">
                        <HiDownload />
                        <span>Download Resume</span>
                    </a>
                </motion.div>
            </div>
        </motion.section>
    );
};

export default ContactTerminal;
