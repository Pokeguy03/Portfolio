import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState, useRef, useCallback } from 'react';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa6';
import './SystemBoot.css';

const HeroCodeCard = () => {
    const cardRef = useRef(null);
    const rafRef = useRef(null);
    const rotateX = useMotionValue(0);
    const rotateY = useMotionValue(0);

    const springX = useSpring(rotateX, { stiffness: 80, damping: 30 });
    const springY = useSpring(rotateY, { stiffness: 80, damping: 30 });

    const handleMouseMove = useCallback((e) => {
        if (rafRef.current) return;
        rafRef.current = requestAnimationFrame(() => {
            const card = cardRef.current;
            if (!card) { rafRef.current = null; return; }
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
            const y = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
            rotateY.set(x * 8);
            rotateX.set(-y * 8);
            rafRef.current = null;
        });
    }, [rotateX, rotateY]);

    const handleMouseLeave = useCallback(() => {
        rotateX.set(0);
        rotateY.set(0);
    }, [rotateX, rotateY]);

    const codeLines = [
        { indent: 0, content: <><span className="cc-keyword">const</span> <span className="cc-var">developer</span> <span className="cc-op">=</span> {'{'}</> },
        { indent: 1, content: <><span className="cc-key">name</span>: <span className="cc-string">"Gurunath M"</span>,</> },
        { indent: 1, content: <><span className="cc-key">focus</span>: [<span className="cc-string">"Python"</span>, <span className="cc-string">"AI"</span>, <span className="cc-string">"ML"</span>],</> },
        { indent: 1, content: <><span className="cc-key">driven_by</span>: <span className="cc-string">"Excellence"</span></> },
        { indent: 0, content: <><span className="cc-keyword">{'}'};</span></> },
        { indent: 0, content: <>&nbsp;</> },
        { indent: 0, content: <><span className="cc-comment">{'// Architectural precision meets'}</span></> },
        { indent: 0, content: <><span className="cc-comment">{'// creative execution.'}</span></> },
    ];

    return (
        <div className="hero-card-scene">
            <div
                className="hero-card-perspective"
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
            >
                {/* Stacked glass panels — pure CSS, no JS animation */}
                <motion.div className="glass-stack glass-stack--1" style={{ rotateX: springX, rotateY: springY }} />
                <motion.div className="glass-stack glass-stack--2" style={{ rotateX: springX, rotateY: springY }} />
                <motion.div className="glass-stack glass-stack--3" style={{ rotateX: springX, rotateY: springY }} />

                {/* Main code card — tilt only, no continuous float */}
                <motion.div className="hero-code-card" style={{ rotateX: springX, rotateY: springY }}>
                    <div className="cc-dots">
                        <span className="cc-dot cc-dot--red"></span>
                        <span className="cc-dot cc-dot--yellow"></span>
                        <span className="cc-dot cc-dot--green"></span>
                    </div>
                    <div className="cc-code">
                        {codeLines.map((line, i) => (
                            <div
                                key={i}
                                className="cc-line cc-line-animate"
                                style={{
                                    paddingLeft: `${line.indent * 1.5}rem`,
                                    animationDelay: `${0.8 + i * 0.12}s`,
                                }}
                            >
                                {line.content}
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

const SystemBoot = () => {
    const [titleText, setTitleText] = useState('');
    const fullTitle = 'Python enthusiast · Full Stack Developer · ML Engineer';
    const sectionRef = useRef(null);

    useEffect(() => {
        let index = 0;
        const typingInterval = setInterval(() => {
            if (index <= fullTitle.length) {
                setTitleText(fullTitle.slice(0, index));
                index++;
            } else {
                clearInterval(typingInterval);
            }
        }, 45);
        return () => clearInterval(typingInterval);
    }, []);

    return (
        <section className="hero-section" id="home" ref={sectionRef}>

            {/* Static decorative shapes — CSS-only, no JS animation */}
            <div className="hero-shapes">
                <div className="hero-shape hero-shape--ring" style={{ width: 60, height: 60, left: '12%', top: '18%' }} />
                <div className="hero-shape hero-shape--dot" style={{ width: 40, height: 40, left: '85%', top: '22%' }} />
                <div className="hero-shape hero-shape--cross" style={{ width: 80, height: 80, left: '78%', top: '65%' }} />
                <div className="hero-shape hero-shape--ring" style={{ width: 30, height: 30, left: '8%', top: '72%' }} />
            </div>

            {/* Static glow — no animation */}
            <div className="hero-glow" />

            <div className="hero-container">
                <div className="hero-text hero-text-animate">
                    {/* Role badge */}
                    <div className="hero-badge hero-animate" style={{ animationDelay: '0.2s' }}>
                        <span className="badge-dot"></span>
                        Available for Opportunities
                    </div>

                    <h1 className="hero-name gradient-text hero-animate" style={{ animationDelay: '0.3s' }}>
                        Gurunath M
                    </h1>

                    <div className="hero-title-container hero-animate" style={{ animationDelay: '0.5s' }}>
                        <p className="hero-title">
                            {titleText}
                            <span className="typing-cursor">|</span>
                        </p>
                    </div>

                    <div className="hero-divider hero-animate" style={{ animationDelay: '0.7s' }} />

                    <p className="hero-description hero-animate" style={{ animationDelay: '0.9s' }}>
                        Building innovative solutions with modern technologies.
                        Passionate about creating seamless user experiences.
                    </p>

                    <div className="hero-cta hero-animate" style={{ animationDelay: '1.1s' }}>
                        <a href="#projects" className="btn btn-primary">
                            <span>View My Work</span>
                            <span className="btn-arrow">→</span>
                        </a>
                        <a href="#contact" className="btn btn-secondary">
                            <span>Get In Touch</span>
                        </a>
                    </div>

                    <div className="hero-social-icons hero-animate" style={{ animationDelay: '1.3s' }}>
                        <a href="https://github.com/Pokeguy03" target="_blank" rel="noopener noreferrer" className="hero-social-link" aria-label="GitHub">
                            <SiGithub />
                        </a>
                        <a href="https://www.linkedin.com/in/gurunath-m-24441427b" target="_blank" rel="noopener noreferrer" className="hero-social-link" aria-label="LinkedIn">
                            <FaLinkedin />
                        </a>
                    </div>
                </div>

                {/* 3D Code Card */}
                <HeroCodeCard />
            </div>

            <div className="scroll-indicator">
                <div className="scroll-dot" />
            </div>
        </section>
    );
};

export default SystemBoot;
