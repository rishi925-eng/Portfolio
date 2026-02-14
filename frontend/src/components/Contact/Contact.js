import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { toast } from 'react-toastify';
import { FaEnvelope, FaLinkedin, FaGithub, FaMapMarkerAlt } from 'react-icons/fa';
import { SiLeetcode, SiCodechef, SiCodeforces } from 'react-icons/si';
import { contactAPI } from '../../utils/api';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });
    const [submitting, setSubmitting] = useState(false);

    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        try {
            await contactAPI.create(formData);
            toast.success('Message sent successfully! I\'ll get back to you soon.');
            setFormData({
                name: '',
                email: '',
                subject: '',
                message: '',
            });
        } catch (error) {
            console.error('Error sending message:', error);
            toast.error('Failed to send message. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 },
        },
    };

    const contactMethods = [
        {
            icon: <FaEnvelope />,
            title: 'Email',
            value: 'rishidiwakar925@gmail.com',
            link: 'mailto:rishidiwakar925@gmail.com',
        },
        {
            icon: <FaLinkedin />,
            title: 'LinkedIn',
            value: 'Connect with me',
            link: 'https://www.linkedin.com/in/rishi-diwakar-a87b86263/',
        },
        {
            icon: <FaMapMarkerAlt />,
            title: 'Location',
            value: 'Gorakhpur, India',
            link: null,
        },
    ];

    const socialPlatforms = [
        { icon: <FaGithub />, name: 'GitHub', url: 'https://github.com/rishi925-eng' },
        { icon: <FaLinkedin />, name: 'LinkedIn', url: 'https://www.linkedin.com/in/rishi-diwakar-a87b86263/' },
        { icon: <SiLeetcode />, name: 'LeetCode', url: 'https://leetcode.com/u/rishi925/' },
        { icon: <SiCodechef />, name: 'CodeChef', url: 'https://www.codechef.com/users/rishi_925' },
        { icon: <SiCodeforces />, name: 'Codeforces', url: 'https://codeforces.com/profile/rishi925' },
    ];

    return (
        <section id="contact" className="contact section">
            <div className="container">
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                    variants={containerVariants}
                >
                    <motion.div className="section-title" variants={itemVariants}>
                        <h2>Get In Touch</h2>
                    </motion.div>

                    <div className="contact-container">
                        <motion.div className="contact-info" variants={itemVariants}>
                            <div className="contact-intro">
                                <h2>Let's Work Together</h2>
                                <p>
                                    I'm always open to discussing new projects, innovative ideas, and opportunities to contribute to exciting teams. 
                                    Whether you want to collaborate or just connect, feel free to reach out!
                                </p>
                            </div>

                            <div className="contact-methods">
                                {contactMethods.map((method, index) => (
                                    <motion.div
                                        key={index}
                                        variants={itemVariants}
                                        whileHover={{ x: 10 }}
                                    >
                                        {method.link ? (
                                            <a
                                                href={method.link}
                                                className="contact-method"
                                                target={method.link.startsWith('http') ? '_blank' : '_self'}
                                                rel="noopener noreferrer"
                                            >
                                                <div className="contact-method-icon">{method.icon}</div>
                                                <div className="contact-method-info">
                                                    <h4>{method.title}</h4>
                                                    <p>{method.value}</p>
                                                </div>
                                            </a>
                                        ) : (
                                            <div className="contact-method">
                                                <div className="contact-method-icon">{method.icon}</div>
                                                <div className="contact-method-info">
                                                    <h4>{method.title}</h4>
                                                    <p>{method.value}</p>
                                                </div>
                                            </div>
                                        )}
                                    </motion.div>
                                ))}
                            </div>

                            <div className="social-links-section">
                                <h3>Connect With Me</h3>
                                <div className="social-links-grid">
                                    {socialPlatforms.map((platform, index) => (
                                        <motion.a
                                            key={index}
                                            href={platform.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="social-link-card"
                                            variants={itemVariants}
                                            whileHover={{ y: -5 }}
                                        >
                                            <div className="social-link-icon">{platform.icon}</div>
                                            <span className="social-link-name">{platform.name}</span>
                                        </motion.a>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        <motion.div className="contact-form" variants={itemVariants}>
                            <form onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label htmlFor="name">Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Your Name"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="your.email@example.com"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="subject">Subject</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        placeholder="What's this about?"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Your message here..."
                                        required
                                    ></textarea>
                                </div>

                                <button type="submit" className="submit-btn" disabled={submitting}>
                                    {submitting ? 'Sending...' : 'Send Message'}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
export default Contact;
