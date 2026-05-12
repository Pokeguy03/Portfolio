import { motion, useScroll, useSpring } from 'framer-motion';
import { useRef, useEffect } from 'react';
import Navbar from './components/Navbar';
import SystemBoot from './components/SystemBoot';
import TerminalPanel from './components/TerminalPanel';
import SkillsMatrix from './components/SkillsMatrix';
import Experience from './components/Experience';
import ProjectsGrid from './components/ProjectsGrid';
import CodingProfiles from './components/CodingProfiles';
import ContactTerminal from './components/ContactTerminal';
import './App.css';

function App() {
  const containerRef = useRef(null);
  const glowRef = useRef(null);
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Cursor glow — direct DOM update, zero React re-renders
  useEffect(() => {
    let raf;
    const handleMouseMove = (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        if (glowRef.current) {
          glowRef.current.style.transform = `translate3d(${e.clientX - 125}px, ${e.clientY - 125}px, 0)`;
        }
        raf = null;
      });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="app" ref={containerRef}>
      {/* Scroll Progress Bar */}
      <motion.div className="scroll-progress" style={{ scaleX }} />

      {/* Cursor Glow — transform-driven, GPU-composited */}
      <div className="cursor-glow" ref={glowRef} />

      <Navbar />

      <motion.main
        className="main-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <SystemBoot />
        <TerminalPanel />
        <SkillsMatrix />
        <Experience />
        <ProjectsGrid />
        <CodingProfiles />
        <ContactTerminal />
      </motion.main>

      <footer className="app-footer">
        <p className="footer-text">
          © 2026 Gurunath M
        </p>
      </footer>

      {/* Static Background Orbs — no scroll-driven transforms, pure CSS */}
      <div className="parallax-bg">
        <div className="parallax-orb parallax-orb--1" />
        <div className="parallax-orb parallax-orb--2" />
        <div className="parallax-orb parallax-orb--3" />
        <div className="parallax-orb parallax-orb--4" />
      </div>
    </div>
  );
}

export default App;
