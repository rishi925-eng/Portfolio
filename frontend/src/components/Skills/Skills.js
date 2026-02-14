import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
    FaReact,
    FaNodeJs,
    FaCode,
    FaGitAlt,
    FaDatabase,
} from 'react-icons/fa';
import {
    SiMongodb,
    SiExpress,
    SiJavascript,
    SiHtml5,
    SiCss3,
    SiTailwindcss,
    SiPostman,
    SiVisualstudiocode,
    SiCplusplus,
    SiTypescript,
    SiNextdotjs,
    SiNestjs,
    SiPostgresql,
    SiSocketdotio,
} from 'react-icons/si';
import './Skills.css';

const Skills = () => {
    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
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

    const skillCategories = [
        {
            title: 'Frontend Development',
            icon: <FaReact />,
            skills: [
                { name: 'React.js', level: '90%', icon: <FaReact /> },
                { name: 'Next.js', level: '85%', icon: <SiNextdotjs /> },
                { name: 'JavaScript (ES6+)', level: '90%', icon: <SiJavascript /> },
                { name: 'TypeScript', level: '85%', icon: <SiTypescript /> },
                { name: 'HTML5 & CSS3', level: '95%', icon: <SiHtml5 /> },
                { name: 'Tailwind CSS', level: '85%', icon: <SiTailwindcss /> },
            ],
        },
        {
            title: 'Backend Development',
            icon: <FaNodeJs />,
            skills: [
                { name: 'Node.js', level: '90%', icon: <FaNodeJs /> },
                { name: 'Express.js', level: '90%', icon: <SiExpress /> },
                { name: 'NestJS', level: '80%', icon: <SiNestjs /> },
                { name: 'RESTful APIs', level: '90%', icon: <FaCode /> },
                { name: 'Socket.IO', level: '85%', icon: <SiSocketdotio /> },
            ],
        },
        {
            title: 'Database & Tools',
            icon: <FaDatabase />,
            skills: [
                { name: 'MongoDB', level: '90%', icon: <SiMongodb /> },
                { name: 'PostgreSQL', level: '80%', icon: <SiPostgresql /> },
                { name: 'Git & GitHub', level: '90%', icon: <FaGitAlt /> },
                { name: 'Postman', level: '85%', icon: <SiPostman /> },
                { name: 'VS Code', level: '95%', icon: <SiVisualstudiocode /> },
            ],
        },
        {
            title: 'Programming & DSA',
            icon: <FaCode />,
            skills: [
                { name: 'C++', level: '90%', icon: <SiCplusplus /> },
                { name: 'JavaScript', level: '90%', icon: <SiJavascript /> },
                { name: 'Data Structures', level: '85%', icon: <FaCode /> },
                { name: 'Algorithms', level: '85%', icon: <FaCode /> },
                { name: 'Problem Solving', level: '90%', icon: <FaCode /> },
            ],
        },
    ];

    return (
        <section id="skills" className="skills section">
            <div className="container">
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                    variants={containerVariants}
                >
                    <motion.div className="section-title" variants={itemVariants}>
                        <h2>Skills & Technologies</h2>
                    </motion.div>

                    <motion.div className="skills-grid" variants={containerVariants}>
                        {skillCategories.map((category, categoryIndex) => (
                            <motion.div
                                key={categoryIndex}
                                className="skill-category"
                                variants={itemVariants}
                                whileHover={{ y: -10 }}
                            >
                                <div className="skill-category-header">
                                    <div className="skill-category-icon">{category.icon}</div>
                                    <h3 className="skill-category-title">{category.title}</h3>
                                </div>

                                <div className="skills-list">
                                    {category.skills.map((skill, skillIndex) => (
                                        <div key={skillIndex} className="skill-item">
                                            <div className="skill-header">
                                                <span className="skill-name">
                                                    <span className="skill-icon">{skill.icon}</span>
                                                    {skill.name}
                                                </span>
                                                <span className="skill-level">{skill.level}</span>
                                            </div>
                                            <div className="skill-bar">
                                                <motion.div
                                                    className="skill-progress"
                                                    initial={{ width: 0 }}
                                                    animate={inView ? { width: skill.level } : { width: 0 }}
                                                    transition={{ duration: 1.5, delay: categoryIndex * 0.2 + skillIndex * 0.1 }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
