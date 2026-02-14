import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
    FaBriefcase,
    FaGraduationCap,
    FaAward,
    FaTrophy,
    FaDownload,
    FaCalendar,
    FaBuilding,
    FaCertificate,
    FaStar,
    FaCode,
    FaMedal,
} from 'react-icons/fa';
import './Resume.css';

const Resume = () => {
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
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 },
        },
    };

    const handleDownloadResume = () => {
        // Create a simple resume download
        const link = document.createElement('a');
        link.href = "/Rishi_Resume.pdf"; // PDF file in public folder
        link.download = "Rishi_Resume.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const experience = [
        {
            title: 'Executive Member & Event Coordinator',
            company: 'FLUX - MMMUT Technical Society',
            period: '2024 - Present',
            description: 'Leading technical initiatives and coordinating major technical events for the college community.',
            achievements: [
                'Successfully coordinated iDEATHON 2025 with 200+ participants',
                'Organized technical workshops and coding competitions',
                'Managed event logistics and team coordination for multiple events',
                'Mentored juniors in technical skills and project development',
            ],
            skills: ['Leadership', 'Event Management', 'Team Coordination', 'Technical Training'],
        },
        {
            title: 'Code Veda 2025 Qualifier',
            company: 'National Hackathon Platform',
            period: '2025',
            description: 'Secured a place in the Online Round among 6000+ participants across the country.',
            achievements: [
                'Qualified among top performers from 6000+ participants nationwide',
                'Explored problem-solving in real-world scenarios',
                'Tested technical and creative abilities on national platform',
            ],
            skills: ['Problem Solving', 'Innovation', 'Real-world Applications'],
        },
    ];

    const education = [
        {
            degree: 'Bachelor of Technology in Information Technology',
            institution: 'Madan Mohan Malaviya University of Technology, Gorakhpur',
            period: '2024 - 2028',
            grade: 'CGPA: 7.8/10',
            description: 'Specializing in MERN Stack Development and Problem Solving',
            achievements: [
                'Code Veda 2025 - Qualified among 6000+ participants nationwide',
                'IIT Bombay Techfest - National Finalist',
                'AlgOlympics - 4th Rank (National Level)',
                'Arunoday Coding Competition - 1st Rank (College Level)',
            ],
        },
    ];

    const certifications = [
        {
            title: 'Code Veda 2025 - Online Round Qualifier',
            issuer: 'Code Veda Hackathon',
            date: '2025',
            icon: <FaCertificate />,
        },
        
        {
            title: 'Code for Bharat Season 2',
            issuer: 'Tech Masters India',
            date: 'Jul-Aug 2025',
            icon: <FaCertificate />,
        },
        {
            title: 'Technex \'25 - Eco Hackathon',
            issuer: 'IIT (BHU) Varanasi',
            date: '2025',
            icon: <FaCertificate />,
        },
        {
            title: 'iDEATHON 2025 - Coordinator',
            issuer: 'FLUX MMMUT Gorakhpur',
            date: 'Dec 2025',
            icon: <FaCertificate />,
        },
    ];

    const achievements = [
        {
            icon: <FaTrophy />,
            title: 'Code Veda 2025',
            description: 'Qualified among 6000+ participants nationwide',
        },
        {
            icon: <FaMedal />,
            title: 'IIT Bombay Techfest',
            description: 'National Finalist - Top Performer',
        },
        {
            icon: <FaStar />,
            title: 'AlgOlympics 2024',
            description: '4th Rank - Regional Level Competition',
        },
        {
            icon: <FaCode />,
            title: 'Arunoday Competition',
            description: '1st Rank - College Level Coding Event',
        },
    ];

    return (
        <section id="resume" className="resume section">
            <div className="container">
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                    variants={containerVariants}
                >
                    {/* Header */}
                    <motion.div className="resume-header" variants={itemVariants}>
                        <h2>Resume</h2>
                        <p className="resume-tagline">
                            A comprehensive overview of my academic journey, technical skills, and achievements
                        </p>
                        <motion.button
                            className="download-resume-btn"
                            onClick={handleDownloadResume}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <FaDownload className="download-icon" />
                            Download Resume
                        </motion.button>
                    </motion.div>

                    {/* Experience & Education */}
                    <div className="resume-content">
                        {/* Experience */}
                        <motion.div className="resume-section" variants={itemVariants}>
                            <div className="section-header">
                                <div className="section-icon">
                                    <FaBriefcase />
                                </div>
                                <h3>Achievements & Recognition</h3>
                            </div>

                            <div className="timeline">
                                {experience.map((exp, index) => (
                                    <motion.div
                                        key={index}
                                        className="timeline-item"
                                        variants={itemVariants}
                                        whileHover={{ x: 10 }}
                                    >
                                        <div className="timeline-header">
                                            <div>
                                                <h4 className="timeline-title">{exp.title}</h4>
                                                <div className="timeline-company">
                                                    <FaBuilding className="company-icon" />
                                                    {exp.company}
                                                </div>
                                            </div>
                                            <div className="timeline-period">
                                                <FaCalendar />
                                                {exp.period}
                                            </div>
                                        </div>
                                        <p className="timeline-description">{exp.description}</p>
                                        <ul className="timeline-achievements">
                                            {exp.achievements.map((achievement, i) => (
                                                <li key={i}>{achievement}</li>
                                            ))}
                                        </ul>
                                        <div className="timeline-skills">
                                            {exp.skills.map((skill, i) => (
                                                <span key={i} className="skill-tag">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Education */}
                        <motion.div className="resume-section" variants={itemVariants}>
                            <div className="section-header">
                                <div className="section-icon">
                                    <FaGraduationCap />
                                </div>
                                <h3>Education</h3>
                            </div>

                            <div className="timeline">
                                {education.map((edu, index) => (
                                    <motion.div
                                        key={index}
                                        className="timeline-item"
                                        variants={itemVariants}
                                        whileHover={{ x: 10 }}
                                    >
                                        <div className="timeline-header">
                                            <div>
                                                <h4 className="timeline-title">{edu.degree}</h4>
                                                <div className="timeline-company">
                                                    <FaBuilding className="company-icon" />
                                                    {edu.institution}
                                                </div>
                                            </div>
                                            <div className="timeline-period">
                                                <FaCalendar />
                                                {edu.period}
                                            </div>
                                        </div>
                                        <div className="timeline-grade">{edu.grade}</div>
                                        <p className="timeline-description">{edu.description}</p>
                                        <ul className="timeline-achievements">
                                            {edu.achievements.map((achievement, i) => (
                                                <li key={i}>{achievement}</li>
                                            ))}
                                        </ul>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Certifications */}
                    <motion.div className="resume-section" variants={itemVariants} style={{ marginTop: '3rem' }}>
                        <div className="section-header">
                            <div className="section-icon">
                                <FaAward />
                            </div>
                            <h3>Certifications</h3>
                        </div>

                        <div className="certifications-grid">
                            {certifications.map((cert, index) => (
                                <motion.div
                                    key={index}
                                    className="certification-card"
                                    variants={itemVariants}
                                    whileHover={{ y: -5 }}
                                >
                                    <div className="cert-header">
                                        <div className="cert-icon">{cert.icon}</div>
                                        <div className="cert-info">
                                            <h4>{cert.title}</h4>
                                            <p className="cert-issuer">{cert.issuer}</p>
                                        </div>
                                    </div>
                                    <div className="cert-date">
                                        <FaCalendar />
                                        {cert.date}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Achievements */}
                    <motion.div className="resume-section" variants={itemVariants} style={{ marginTop: '3rem' }}>
                        <div className="section-header">
                            <div className="section-icon">
                                <FaTrophy />
                            </div>
                            <h3>Achievements</h3>
                        </div>

                        <div className="achievements-grid">
                            {achievements.map((achievement, index) => (
                                <motion.div
                                    key={index}
                                    className="achievement-card"
                                    variants={itemVariants}
                                    whileHover={{ scale: 1.05 }}
                                >
                                    <div className="achievement-icon">{achievement.icon}</div>
                                    <h4 className="achievement-title">{achievement.title}</h4>
                                    <p className="achievement-description">{achievement.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Resume;
