import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './About.css';

const About = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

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
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 },
        },
    };

    return (
        <section id="about" className="about section">
            <div className="container">
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                    variants={containerVariants}
                >
                    <motion.div className="section-title" variants={itemVariants}>
                        <h2>About Me</h2>
                    </motion.div>

                    <div className="about-content">
                        <motion.div className="about-image-container" variants={itemVariants}>
                            <div className="about-decorative-element"></div>
                            <div className="about-decorative-element"></div>
                            <div className="about-image-wrapper">
                                <img
                                    src="/Rishi.jpeg"
                                    alt="Rishi Diwakar"
                                    className="about-image"
                                />
                            </div>
                        </motion.div>

                        <motion.div className="about-text" variants={itemVariants}>
                            <h2>MERN Stack Developer</h2>
                            <p className="about-intro">
                                B.Tech student in <strong>Information Technology</strong> at <strong>MMMUT Gorakhpur</strong> 
                                (CGPA: <strong>7.8</strong>), passionate about building impactful web applications.
                            </p>
                            <p className="about-expertise">
                                Specializing in <strong>MERN Stack</strong> development - creating full-stack applications with 
                                <strong>MongoDB, Express.js, React.js, and Node.js</strong>.
                            </p>
                            <p className="about-passion">
                                <strong>IIT Bombay Techfest Finalist</strong> • <strong>AlgOlympics Winner</strong> • 
                                <strong>Executive at FLUX MMMUT</strong>
                            </p>

                            <motion.div className="about-stats" variants={containerVariants}>
                                <motion.div className="stat-item" variants={itemVariants}>
                                    <span className="stat-number">7.8</span>
                                    <span className="stat-label">CGPA</span>
                                </motion.div>
                                <motion.div className="stat-item" variants={itemVariants}>
                                    <span className="stat-number">3+</span>
                                    <span className="stat-label">Projects</span>
                                </motion.div>
                                <motion.div className="stat-item" variants={itemVariants}>
                                    <span className="stat-number">5+</span>
                                    <span className="stat-label">Tech Stacks</span>
                                </motion.div>
                            </motion.div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
