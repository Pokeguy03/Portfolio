import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { SiReact, SiPython, SiJavascript, SiTensorflow, SiDocker, SiGit, SiCplusplus, SiMysql, SiHtml5 } from 'react-icons/si';
import './SkillsMatrix.css';

const AnimatedCounter = ({ value, inView }) => {
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        if (!inView) return;
        const controls = animate(0, value, {
            duration: 1.5,
            ease: [0.4, 0, 0.2, 1],
            onUpdate: (v) => setDisplayValue(Math.round(v)),
        });
        return () => controls.stop();
    }, [inView, value]);

    return <span className="progress-label">{displayValue}%</span>;
};

const SkillsMatrix = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });

    const skills = [
        { name: 'Python', icon: <SiPython />, level: 90, description: 'Django, Flask, FastAPI, Data Science' },
        { name: 'Machine Learning', icon: <SiTensorflow />, level: 85, description: 'TensorFlow, PyTorch, Scikit-learn, Neural Networks' },
        { name: 'SQL & Databases', icon: <SiMysql />, level: 82, description: 'MySQL, PostgreSQL, MongoDB, Query Optimization' },
        { name: 'C', icon: <SiCplusplus />, level: 78, description: 'OOP, STL, Data Structures, Competitive Programming' },
        { name: 'React Ecosystem', icon: <SiReact />, level: 95, description: 'React, Next.js, Redux, Hooks, Context API' },
        { name: 'HTML / CSS', icon: <SiHtml5 />, level: 93, description: 'Semantic HTML5, CSS3, Flexbox, Grid, Animations' },
        { name: 'JavaScript/TypeScript', icon: <SiJavascript />, level: 92, description: 'ES6+, TypeScript, Node.js, Express' },
        { name: 'DevOps & Cloud', icon: <SiDocker />, level: 75, description: 'Docker, AWS, CI/CD, Kubernetes' },
        { name: 'Version Control', icon: <SiGit />, level: 88, description: 'Git, GitHub, GitLab, Collaboration' }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <section className="skills-section" id="skills" ref={ref}>
            <div className="section-header">
                <h2 className="section-title gradient-text">Skills & Expertise</h2>
                <div className="title-underline"></div>
            </div>

            <motion.div
                className="skills-grid"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
            >
                {skills.map((skill, index) => (
                    <motion.div
                        key={index}
                        variants={itemVariants}
                        className="skill-card neu-card"
                    >
                        <div className="skill-icon-wrap">
                            {skill.icon}
                        </div>
                        <div className="skill-body">
                            <h3 className="skill-name">{skill.name}</h3>
                            <p className="skill-description">{skill.description}</p>
                            <div className="skill-progress">
                                <div className="progress-bar neu-pressed">
                                    <motion.div
                                        className="progress-fill"
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${skill.level}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.2, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
                                    />
                                </div>
                                <AnimatedCounter value={skill.level} inView={isInView} />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default SkillsMatrix;
