import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import Typewriter from '../Typewriter/Typewriter';
import './Hero.css';

const Hero = () => {
    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const socialLinks = [
        { icon: <FaLinkedin />, url: 'https://www.linkedin.com/in/rishi-diwakar-a87b86263/', name: 'LinkedIn' },
        { icon: <FaGithub />, url: 'https://github.com/rishi925-eng', name: 'GitHub' },
        { icon: <SiLeetcode />, url: 'https://leetcode.com/u/rishi925/', name: 'LeetCode' },
    ];

    return (
        <section id="home" className="hero section">
            <div className="hero-floating-elements">
                
                
        
                
            </div>

            <div className="container">
                <div className="hero-container">
                    <motion.div
                        className="hero-content"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <motion.p
                            className="hero-greeting"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            Hi I Am
                        </motion.p>

                        <motion.h1
                            className="hero-title"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            Rishi
                        </motion.h1>

                        <motion.h2
                            className="hero-subtitle"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                            <Typewriter
                                texts={[
                                    "Full Stack Developer",
                                    "MERN Stack Specialist",
                                    "Competitive Programmer",
                                    "Problem Solver"
                                ]}
                                delay={100}
                                pauseMs={2000}
                            />
                        </motion.h2>

                        <motion.p
                            className="hero-description"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                        >
                            Passionate about building scalable web applications and solving complex problems.
                            I create modern, responsive, and user-friendly digital experiences using cutting-edge technologies.
                        </motion.p>

                        <motion.div
                            className="hero-buttons"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                        >
                            <button
                                className="btn btn-primary"
                                onClick={() => {
                                    const link = document.createElement('a');
                                    link.href = "/Rishi_Resume.pdf";
                                    link.download = 'Rishi_Resume.pdf';
                                    document.body.appendChild(link);
                                    link.click();
                                    document.body.removeChild(link);
                                }}
                            >
                                Download Resume
                            </button>
                            <button className="btn btn-outline" onClick={() => scrollToSection('projects')}>
                                View My Work
                            </button>
                        </motion.div>

                        <motion.div
                            className="hero-social-links"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8 }}
                        >
                            {socialLinks.map((social, index) => (
                                <motion.a
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-icon"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.8 + index * 0.1 }}
                                    title={social.name}
                                >
                                    {social.icon}
                                </motion.a>
                            ))}
                        </motion.div>
                    </motion.div>

                    <motion.div
                        className="hero-visual"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="card-3d-wrap">
                            <motion.div
                                className="card-3d-wrapper"
                                whileHover={{ rotateX: 5, rotateY: 5, scale: 1.05 }}
                                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                            >
                                <div className="hero-image-container">
                                    <div className="hero-image-bg"></div>
                                    <motion.div
                                        className="hero-orbit large"
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                                    >
                                        <div className="hero-orbit-dot"></div>
                                    </motion.div>
                                    <motion.div
                                        className="hero-orbit dashed"
                                        animate={{ rotate: -360 }}
                                        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                                    >
                                        <div className="hero-orbit-dot" style={{ background: 'var(--secondary)' }}></div>
                                    </motion.div>

                                    <img
                                        src="https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?w=500&h=500&fit=crop"
                                        alt="Rishi Diwakar"
                                        className="hero-image"
                                    />

                                    <motion.div
                                        className="floating-badge"
                                        initial={{ y: 20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        transition={{ delay: 1 }}
                                    >
                                        <span className="badge-icon">⚡</span>
                                        <div className="badge-text">
                                            <span className="badge-title">Open to Work</span>
                                            <span className="badge-subtitle">Available now</span>
                                        </div>
                                    </motion.div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>

            <motion.div
                className="scroll-indicator"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.8 }}
                onClick={() => scrollToSection('about')}
            >
                <span className="scroll-text">Scroll Down</span>
                <div className="scroll-mouse">
                    <div className="scroll-wheel"></div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
