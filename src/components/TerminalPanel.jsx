import { motion } from 'framer-motion';
import { HiAcademicCap, HiCode, HiLightningBolt, HiStar } from 'react-icons/hi';
import './TerminalPanel.css';

const TerminalPanel = () => {
    const stats = [
        { value: '10+', label: 'Projects Built', icon: <HiCode /> },
        { value: '500+', label: 'Problems Solved', icon: <HiLightningBolt /> },
        { value: '8+', label: 'Hackathons', icon: <HiStar /> },
        { value: 'B.TECH.', label: 'Computer Science', icon: <HiAcademicCap /> },
    ];

    const funFacts = [
        { emoji: '🌙', text: 'Night owl coder' },
        { emoji: '🤖', text: 'AI enthusiast' },
        { emoji: '🏆', text: 'Hackathon competitor' },
        { emoji: '🌐', text: 'Open source contributor' },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    return (
        <motion.section
            className="about-section"
            id="about"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
        >
            <div className="section-header">
                <h2 className="section-title gradient-text">About Me</h2>
                <div className="title-underline"></div>
            </div>

            <div className="about-layout">
                {/* Bio Card */}
                <motion.div
                    className="about-bio neu-card"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                >
                    <div className="about-icon">✦</div>
                    <h3>Who I Am</h3>
                    <p>
                        I'm a Computer Science undergraduate passionate about building
                        full-stack applications and exploring the frontiers of Machine Learning.
                        I specialize in React, Python, and modern web technologies — turning
                        ideas into polished, performant products.
                    </p>
                    <p>
                        When I'm not shipping code, you'll find me competing in hackathons,
                        solving algorithmic challenges on LeetCode & GFG, or tinkering with
                        hardware projects involving ESP32 microcontrollers.
                    </p>
                </motion.div>

                {/* Stats Grid */}
                <motion.div
                    className="about-stats"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            className="stat-card neu-card"
                            variants={itemVariants}
                        >
                            <span className="stat-icon">{stat.icon}</span>
                            <span className="stat-value">{stat.value}</span>
                            <span className="stat-label">{stat.label}</span>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Fun Facts Row */}
            <motion.div
                className="about-funfacts"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                {funFacts.map((fact, index) => (
                    <motion.div
                        key={index}
                        className="funfact-chip"
                        variants={itemVariants}
                    >
                        <span className="funfact-emoji">{fact.emoji}</span>
                        <span>{fact.text}</span>
                    </motion.div>
                ))}
            </motion.div>
        </motion.section>
    );
};

export default TerminalPanel;
