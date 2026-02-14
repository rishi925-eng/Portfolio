import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaCode, FaGraduationCap, FaInstagram } from 'react-icons/fa';
import { SiLeetcode, SiCodechef, SiCodeforces } from 'react-icons/si';
import './Footer.css';

const Footer = () => {
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const professionalLinks = [
        { icon: <FaGithub />, url: 'https://github.com/rishi925-eng', label: 'GitHub' },
        { icon: <FaLinkedin />, url: 'https://www.linkedin.com/in/rishi-diwakar-a87b86263/', label: 'LinkedIn' },
        { icon: <FaInstagram />, url: 'https://www.instagram.com/rishidiwkar3202/', label: 'Instagram' },
    ];

    const codingPlatforms = [
        { icon: <SiLeetcode />, url: 'https://leetcode.com/u/rishi925/', label: 'LeetCode' },
        { icon: <SiCodechef />, url: 'https://www.codechef.com/users/rishi_925', label: 'CodeChef' },
        { icon: <SiCodeforces />, url: 'https://codeforces.com/profile/rishi925', label: 'Codeforces' },
    ];

    const navigationLinks = [
        { label: 'Home', id: 'home' },
        { label: 'About', id: 'about' },
        { label: 'Skills', id: 'skills' },
        { label: 'Projects', id: 'projects' },
        { label: 'Resume', id: 'resume' },
        { label: 'Contact', id: 'contact' },
    ];

    return (
        <footer className="footer">
            <div className="container">
                {/* Main Footer Content */}
                <div className="footer-main">
                    {/* Brand & Info Section */}
                    <div className="footer-brand-section">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className="footer-brand"
                        >
                            <h2 className="footer-brand-name">Rishi</h2>
                            <p className="footer-brand-title">Full Stack Developer & Problem Solver</p>
                        </motion.div>
                        
                        <motion.div 
                            className="footer-info"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                        >
                            <div className="footer-info-item">
                                <FaGraduationCap className="info-icon" />
                                <div className="info-content">
                                    <span className="info-label">Education</span>
                                    <span className="info-value">B.Tech IT, MMMUT Gorakhpur</span>
                                </div>
                            </div>
                            <div className="footer-info-item">
                                <FaCode className="info-icon" />
                                <div className="info-content">
                                    <span className="info-label">Specialization</span>
                                    <span className="info-value">MERN Stack Development</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Navigation Section */}
                    <motion.div 
                        className="footer-section"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                    >
                        <h3 className="footer-section-title">Quick Links</h3>
                        <nav className="footer-nav">
                            <ul className="footer-nav-list">
                                {navigationLinks.map((link, index) => (
                                    <li key={index}>
                                        <a
                                            href={`#${link.id}`}
                                            onClick={(e) => {
                                                e.preventDefault();
                                                scrollToSection(link.id);
                                            }}
                                            className="footer-nav-link"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </motion.div>

                    {/* Professional Networks */}
                    <motion.div 
                        className="footer-section"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                    >
                        <h3 className="footer-section-title">Professional</h3>
                        <div className="footer-links-group">
                            {professionalLinks.map((link, index) => (
                                <a
                                    key={index}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="footer-link"
                                    aria-label={link.label}
                                >
                                    <span className="link-icon">{link.icon}</span>
                                    <span className="link-text">{link.label}</span>
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Coding Platforms */}
                    <motion.div 
                        className="footer-section"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                    >
                        <h3 className="footer-section-title">Coding Profiles</h3>
                        <div className="footer-links-group">
                            {codingPlatforms.map((platform, index) => (
                                <a
                                    key={index}
                                    href={platform.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="footer-link"
                                    aria-label={platform.label}
                                >
                                    <span className="link-icon">{platform.icon}</span>
                                    <span className="link-text">{platform.label}</span>
                                </a>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Footer Bottom Bar */}
                <div className="footer-bottom">
                    <div className="footer-divider"></div>
                    <motion.div 
                        className="footer-bottom-content"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
                    >
                        <p className="footer-copyright">
                            © {new Date().getFullYear()} Rishi. All Rights Reserved.
                        </p>
                    </motion.div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
