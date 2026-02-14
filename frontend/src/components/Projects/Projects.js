import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { projectsAPI } from '../../utils/api';
import './Projects.css';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [filteredProjects, setFilteredProjects] = useState([]);
    const [activeFilter, setActiveFilter] = useState('all');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [ref, inView] = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            setLoading(true);
            const response = await projectsAPI.getAll();
            setProjects(response.data);
            setFilteredProjects(response.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching projects:', err);
            setError('Failed to load projects');
            setLoading(false);
        }
    };

    const handleFilter = (filter) => {
        setActiveFilter(filter);
        if (filter === 'all') {
            setFilteredProjects(projects);
        } else if (filter === 'featured') {
            setFilteredProjects(projects.filter((project) => project.featured));
        } else {
            setFilteredProjects(
                projects.filter((project) =>
                    project.technologies.some((tech) =>
                        tech.toLowerCase().includes(filter.toLowerCase())
                    )
                )
            );
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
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

    const filters = [
        { label: 'All Projects', value: 'all' },
        { label: 'Featured', value: 'featured' },
        { label: 'React', value: 'react' },
        { label: 'Node.js', value: 'node' },
        { label: 'MERN', value: 'mongodb' },
    ];

    if (loading) {
        return (
            <section id="projects" className="projects section">
                <div className="container">
                    <div className="section-title">
                        <h2>My Projects</h2>
                    </div>
                    <div className="loading-state">
                        <div className="loading"></div>
                        <p>Loading projects...</p>
                    </div>
                </div>
            </section>
        );
    }

    if (error) {
        return (
            <section id="projects" className="projects section">
                <div className="container">
                    <div className="section-title">
                        <h2>My Projects</h2>
                    </div>
                    <div className="error-state">
                        <p>{error}</p>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section id="projects" className="projects section">
            <div className="container">
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={inView ? 'visible' : 'hidden'}
                    variants={containerVariants}
                >
                    <motion.div className="section-title" variants={itemVariants}>
                        <h2>My Projects</h2>
                    </motion.div>

                    <motion.div className="projects-filter" variants={itemVariants}>
                        {filters.map((filter) => (
                            <button
                                key={filter.value}
                                onClick={() => handleFilter(filter.value)}
                                className={`filter-btn ${activeFilter === filter.value ? 'active' : ''}`}
                            >
                                {filter.label}
                            </button>
                        ))}
                    </motion.div>

                    <motion.div className="projects-grid" variants={containerVariants}>
                        {filteredProjects.map((project) => (
                            <motion.div
                                key={project._id}
                                className="project-card"
                                variants={itemVariants}
                                whileHover={{ y: -10 }}
                            >
                                {project.featured && <div className="featured-badge">Featured</div>}

                                <div className="project-image-container">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="project-image"
                                    />
                                    <div className="project-overlay">
                                        {project.githubUrl && project.githubUrl !== '' && project.githubUrl !== null && (
                                            <a
                                                href={project.githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="project-link"
                                                title="View Code"
                                            >
                                                <FaGithub />
                                            </a>
                                        )}
                                        {project.liveUrl && project.liveUrl !== '' && project.liveUrl !== null && (
                                            <a
                                                href={project.liveUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="project-link"
                                                title="View Live"
                                            >
                                                <FaExternalLinkAlt />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                <div className="project-content">
                                    <h3 className="project-title">{project.title}</h3>
                                    <p className="project-description">{project.description}</p>
                                    <div className="project-technologies">
                                        {project.technologies.map((tech, index) => (
                                            <span key={index} className="tech-tag">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
