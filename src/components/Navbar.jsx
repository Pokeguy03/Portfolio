import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { HiDownload, HiSun, HiMoon } from 'react-icons/hi';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // IntersectionObserver for active link tracking
    useEffect(() => {
        const sectionIds = ['home', 'about', 'skills', 'experience', 'projects', 'coding', 'contact'];
        const observers = [];

        sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (!el) return;

            const observer = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        setActiveSection(id);
                    }
                },
                { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
            );

            observer.observe(el);
            observers.push(observer);
        });

        return () => observers.forEach((obs) => obs.disconnect());
    }, []);

    const menuItems = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Experience', href: '#experience' },
        { name: 'Projects', href: '#projects' },
        { name: 'Coding', href: '#coding' },
        { name: 'Contact', href: '#contact' }
    ];

    return (
        <motion.nav
            className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        >
            <div className="nav-container">
                <motion.a href="#home" className="nav-logo" whileHover={{ scale: 1.03 }}>
                    <span className="gradient-text">GM</span>
                </motion.a>

                <ul className="nav-menu">
                    {menuItems.map((item, index) => (
                        <motion.li
                            key={item.name}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.08, duration: 0.5 }}
                        >
                            <a
                                href={item.href}
                                className={`nav-link ${activeSection === item.href.slice(1) ? 'nav-link--active' : ''}`}
                            >
                                {item.name}
                            </a>
                        </motion.li>
                    ))}
                    <motion.li
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: menuItems.length * 0.08, duration: 0.5 }}
                    >
                        <button
                            className="nav-theme-btn"
                            onClick={toggleTheme}
                            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                        >
                            {theme === 'dark' ? <HiSun /> : <HiMoon />}
                        </button>
                    </motion.li>
                    <motion.li
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: (menuItems.length + 1) * 0.08, duration: 0.5 }}
                    >
                        <a
                            href="/Gurunath_M Resume.pdf"
                            download
                            className="nav-resume-btn"
                        >
                            <HiDownload />
                            Resume
                        </a>
                    </motion.li>
                </ul>

                <div className="nav-right-mobile">
                    <button
                        className="nav-theme-btn nav-theme-btn--mobile"
                        onClick={toggleTheme}
                        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                    >
                        {theme === 'dark' ? <HiSun /> : <HiMoon />}
                    </button>
                    <button className="nav-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
                        <span className={`hamburger ${isOpen ? 'open' : ''}`}></span>
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="mobile-menu"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {menuItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                className={`mobile-link ${activeSection === item.href.slice(1) ? 'mobile-link--active' : ''}`}
                                onClick={() => setIsOpen(false)}
                            >
                                {item.name}
                            </a>
                        ))}
                        <a
                            href="/Gurunath_M Resume.pdf"
                            download
                            className="mobile-link mobile-resume-link"
                            onClick={() => setIsOpen(false)}
                        >
                            <HiDownload /> Download Resume
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
