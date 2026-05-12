import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { SiReact, SiPython, SiTensorflow, SiArduino, SiHuggingface, SiNodedotjs, SiTailwindcss, SiJavascript, SiHtml5 } from 'react-icons/si';
import { HiExternalLink, HiCode } from 'react-icons/hi';
import './ProjectsGrid.css';

const ProjectsGrid = () => {
    const [activeFilter, setActiveFilter] = useState('All');

    const categories = ['All', 'Web', 'ML · AI', 'Full Stack', 'Hardware'];

    const projects = [
        {
            name: 'Re:Focus',
            category: 'Hardware',
            status: 'Ongoing',
            statusClass: 'ongoing',
            description: 'An ESP32-powered IoT focus tracker that monitors attention levels in real-time using microphone, camera, and environmental sensors.',
            tech: [
                { icon: <SiArduino />, name: 'ESP32' },
                { icon: <SiPython />, name: 'Python' },
            ],
            details: 'Built with ESP32 Main + ESP32-CAM modules. Features include real-time audio analysis, OLED display feedback, LED/buzzer alerts, and a companion Python script for computer vision-based attention detection.',
            github: 'https://github.com/Pokeguy03',
            demo: null,
        },
        {
            name: 'Balaji Multitech Solutions',
            category: 'Web',
            status: 'Completed',
            statusClass: 'completed',
            description: 'A real-time business website for showcasing and managing multiple technical and maintenance services including AC, cash counters, water purifiers, batteries, and security cameras.',
            tech: [
                { icon: <SiHtml5 />, name: 'HTML' },
                { icon: <HiCode />, name: 'CSS' },
                { icon: <SiJavascript />, name: 'JavaScript' },
            ],
            details: 'Built with a responsive and user-friendly interface providing customers easy access to service information and business contact details. Features include service showcases, product and maintenance information, customer inquiry sections, and real-time hosting for live accessibility.',
            github: 'https://github.com/Pokeguy03/Balaji_Multi-tech_Solutions-m',
            demo: 'https://balajimulti-techsolutions.com/',
        },
        {
            name: 'Finance Agent That Acts & Thinks',
            category: 'ML · AI',
            status: 'Completed',
            statusClass: 'completed',
            description: 'An AI-powered financial management platform to help businesses manage expenses, track pending client bills, and perform data analysis for better financial decision-making.',
            tech: [
                { icon: <SiReact />, name: 'React.js' },
                { icon: <SiTailwindcss />, name: 'Tailwind CSS' },
            ],
            details: 'Built with a modern dashboard-style interface for efficient financial monitoring and analytics. Features include expense tracking, pending bill identification, client payment management, business data analysis, and intelligent insights for improving operational and financial performance.',
            github: 'https://github.com/Pokeguy03/Finance_Agent_That_Acts_And_Thinks',
            demo: 'https://finance-agent-that-acts-and-thinks.vercel.app/',
        },
        {
            name: 'Res-Q-Net',
            category: 'Full Stack',
            status: 'Completed',
            statusClass: 'completed',
            description: 'A disaster response and emergency assistance platform providing quick access to nearby health camps, emergency support, and rescue assistance during natural disasters.',
            tech: [
                { icon: <SiReact />, name: 'React.js' },
                { icon: <SiTailwindcss />, name: 'Tailwind CSS' },
            ],
            details: 'Built with a modern and responsive interface focused on emergency accessibility and real-time assistance. Features include nearby health camp discovery, emergency help request functionality, disaster support resources, and an intuitive UX for rapid communication during critical situations.',
            github: 'https://github.com/Pokeguy03/ResQNet',
            demo: 'https://res-q-net-yqsn.vercel.app/',
        },
        {
            name: 'Arigo',
            category: 'Web',
            status: 'Completed',
            statusClass: 'completed',
            description: 'An environmental monitoring platform for managing air quality devices, tracking pollution levels, and identifying highly polluted locations through smart connected systems.',
            tech: [
                { icon: <SiHtml5 />, name: 'HTML' },
                { icon: <HiCode />, name: 'CSS' },
                { icon: <SiJavascript />, name: 'JavaScript' },
            ],
            details: 'Built with an interactive and responsive interface for real-time environmental monitoring and device management. Features include air quality tracking, polluted area identification, connected device monitoring, real-time data visualization, and analytics for environmental awareness.',
            github: 'https://github.com/Pokeguy03/AriGo',
            demo: 'https://pokeguy03.github.io/AriGo/',
        },
        {
            name: 'Med-Viz',
            category: 'Web',
            status: 'Completed',
            statusClass: 'completed',
            description: 'An interactive healthcare education platform helping users explore medicines, understand how they are manufactured, and learn how they work in real-world medical treatments.',
            tech: [
                { icon: <SiHtml5 />, name: 'HTML' },
                { icon: <HiCode />, name: 'CSS' },
                { icon: <SiJavascript />, name: 'JavaScript' },
            ],
            details: 'Built with an intuitive and responsive interface simplifying medical concepts for students and the general public. Features include medicine exploration modules, educational content on drug manufacturing, usage explanations, and interactive visual learning sections.',
            github: 'https://github.com/Pokeguy03/MedViz',
            demo: 'https://med-viz-sigma.vercel.app/',
        },
        {
            name: 'Career & Education Advisor',
            category: 'Web',
            status: 'Completed',
            statusClass: 'completed',
            description: 'A career guidance platform helping students explore different career paths, identify their interests, and make informed educational decisions through an interactive interface.',
            tech: [
                { icon: <SiHtml5 />, name: 'HTML' },
                { icon: <HiCode />, name: 'CSS' },
                { icon: <SiJavascript />, name: 'JavaScript' },
            ],
            details: 'Built with a responsive frontend and interactive career exploration modules. Features include domain discovery, educational pathway guidance, career recommendations, and secure user interaction with blockchain-based integration concepts.',
            github: 'https://github.com/Pokeguy03/Hack-ai-thon',
            demo: 'https://hack-ai-thon-one.vercel.app/',
        },
        {
            name: 'Clinical Trial Patient Matching',
            category: 'ML · AI',
            status: 'Completed',
            statusClass: 'completed',
            description: 'NLP pipeline deployed on Hugging Face Spaces for matching patients to clinical trials using transformer models and custom scoring.',
            tech: [
                { icon: <SiPython />, name: 'Python' },
                { icon: <SiHuggingface />, name: 'Hugging Face' },
                { icon: <SiTensorflow />, name: 'ML' },
            ],
            details: 'Uses natural language processing to parse patient records and match them against clinical trial criteria. Features include graded scoring (0–1 range), environment variable configuration, and structured logging.',
            github: 'https://github.com/Pokeguy03/clinical-trial-match',
            demo: null,
        },
    ];

    const filteredProjects = activeFilter === 'All'
        ? projects
        : projects.filter(p => p.category === activeFilter);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.12 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    return (
        <section className="projects-section" id="projects">
            <div className="section-header">
                <h2 className="section-title gradient-text">Projects</h2>
                <div className="title-underline"></div>
            </div>

            {/* Filter Bar */}
            <div className="project-filter-bar">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        className={`filter-btn ${activeFilter === cat ? 'filter-btn--active' : ''}`}
                        onClick={() => setActiveFilter(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={activeFilter}
                    className="projects-grid"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    exit={{ opacity: 0 }}
                >
                    {filteredProjects.map((project) => (
                        <motion.div
                            key={project.name}
                            variants={itemVariants}
                            className="project-card neu-card"
                            layout
                        >
                            <div className="project-header">
                                <h3 className="project-name">{project.name}</h3>
                                <span className={`project-status status-${project.statusClass}`}>
                                    {project.status}
                                </span>
                            </div>

                            <span className="project-category-badge">{project.category}</span>

                            <p className="project-description">{project.description}</p>

                            <div className="project-tech">
                                {project.tech.map((t, i) => (
                                    <span key={i} className="tech-chip" title={t.name}>
                                        {t.icon}
                                        <span className="tech-chip-label">{t.name}</span>
                                    </span>
                                ))}
                            </div>

                            <div className="project-details">
                                <p>{project.details}</p>
                            </div>

                            <div className="project-links">
                                {project.github && (
                                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link-btn">
                                        <HiCode />
                                        <span>GitHub</span>
                                    </a>
                                )}
                                {project.demo && (
                                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link-btn project-link-btn--primary">
                                        <HiExternalLink />
                                        <span>Live Demo</span>
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </AnimatePresence>
        </section>
    );
};

export default ProjectsGrid;
