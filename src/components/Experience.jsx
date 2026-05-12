import { motion } from 'framer-motion';
import { HiAcademicCap, HiCode, HiBadgeCheck } from 'react-icons/hi';
import { BsBriefcase, BsTrophy, BsCodeSlash, BsPeople } from 'react-icons/bs';
import { useState, useRef } from 'react';
import './Experience.css';

// Photo mapping — keys match item.subtitle
const photoMapping = {
    'Big Si Bucks PVT LTD': '/photos/Big Si Bucks.jpg',
    'Build2gether Hackathon': '/photos/Buildtogether.jpeg',
    'AI Financial Intelligence Agent': '/photos/CampusFinAgent.jpeg',
    'InnovoTn': '/photos/InnovaTn.jpeg',
    'Leo Summit Hackathon': '/photos/Leo Summit.jpeg',
    'Maestrominds': '/photos/Maestrominds.jpeg',
    'Full Stack Application': '/photos/ResQNet Healthcare Platform.jpeg',
    'Saint-Gobain Pvt Ltd': '/photos/Saint Gobain.jpeg',
    'VIT x GitHub Hackathon': '/photos/Vit X Github.jpeg',
};

// Individual timeline card with its own self-contained photo popup
const TimelineCard = ({ item, index }) => {
    const [showPhoto, setShowPhoto] = useState(false);
    const hideTimer = useRef(null);
    const photo = photoMapping[item.subtitle];
    const side = index % 2 === 0 ? 'left' : 'right';

    const handleEnter = () => {
        clearTimeout(hideTimer.current);
        if (photo) setShowPhoto(true);
    };

    const handleLeave = () => {
        // Small delay so moving into the popup doesn't hide it
        hideTimer.current = setTimeout(() => setShowPhoto(false), 120);
    };

    return (
        <div
            className={`timeline-card-wrapper timeline-card-wrapper--${side}`}
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
        >
            <div className={`timeline-card neu-card timeline-card--${item.type} ${photo ? 'timeline-card--has-photo' : ''}`}>
                <div className="timeline-year">{item.year}</div>
                <div className="timeline-icon-wrap">{item.icon}</div>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-subtitle">{item.subtitle}</p>
                <p className="timeline-description">{item.description}</p>
                {photo && (
                    <div className="timeline-photo-hint">
                        <span>📸 Hover to view photo</span>
                    </div>
                )}
            </div>

            {/* Photo popup — lives inside the wrapper so hover stays consistent */}
            {photo && showPhoto && (
                <div className={`card-photo-popup card-photo-popup--${side}`}>
                    <img
                        src={photo}
                        alt={item.subtitle}
                        className="card-photo-img"
                    />
                    <div className="card-photo-caption">
                        <span>{item.subtitle}</span>
                    </div>
                </div>
            )}
        </div>
    );
};

const Experience = () => {
    const timeline = [
        {
            year: '2023',
            title: 'Started B.TECH in Computer Science',
            subtitle: 'Engineering College',
            description: 'Began undergraduate studies with a focus on AI and Machine Learning fundamentals, building strong foundations in algorithms, data structures, and software engineering principles.',
            icon: <HiAcademicCap />,
            type: 'education',
        },
        {
            year: '2024',
            title: 'Web Development Intern',
            subtitle: 'Big Si Bucks PVT LTD',
            description: 'Developed a comprehensive career guidance platform with modern frontend technologies. Implemented responsive UI components, integrated RESTful APIs, and enhanced user experience through intuitive design patterns and performance optimization.',
            icon: <BsBriefcase />,
            type: 'internship',
        },
        {
            year: '2025',
            title: 'Hackathon Winner',
            subtitle: 'VIT x GitHub Hackathon',
            description: 'Secured 1st place with ₹15,000 prize for "ARIGO" - an innovative IoT-based air purifying device. Led web development initiatives, creating an interactive dashboard for real-time air quality monitoring and device control.',
            icon: <BsTrophy />,
            type: 'hackathon',
        },
        {
            year: '2025',
            title: 'Swasthya Rakshak',
            subtitle: 'Leo Summit Hackathon',
            description: 'Developed a comprehensive healthcare management system for ASHA workers, featuring patient record tracking, appointment scheduling, and health analytics dashboard with real-time data visualization.',
            icon: <BsCodeSlash />,
            type: 'hackathon',
        },
        {
            year: '2025',
            title: 'Web Development & Digital Twin Intern',
            subtitle: 'Maestrominds',
            description: 'Engineered interactive web applications and simulation-based Digital Twin projects using Pygame. Developed real-time visualization tools and contributed to building scalable simulation frameworks for industrial applications.',
            icon: <BsBriefcase />,
            type: 'internship',
        },
        {
            year: '2025',
            title: 'Computer Vision Intern',
            subtitle: 'Saint-Gobain Pvt Ltd',
            description: 'Implemented real-time Computer Vision systems for industrial flame detection and analysis. Developed Python-based CV pipelines using OpenCV and TensorFlow, achieving 95% accuracy in flame intensity classification for safety monitoring.',
            icon: <BsBriefcase />,
            type: 'internship',
        },
        {
            year: '2025',
            title: 'CampusFinAgent',
            subtitle: 'AI Financial Intelligence Agent',
            description: 'Architected an autonomous AI-powered financial intelligence platform for SMBs, featuring automated invoice processing with OCR, intelligent reconciliation algorithms, and ML-driven predictive analytics for financial insights.',
            icon: <HiCode />,
            type: 'project',
        },
        {
            year: '2025',
            title: 'Top 50 Finalist - Build2gether Hackathon',
            subtitle: 'Build2gether Hackathon',
            description: 'Successfully participated and secured 49th place among 1200+ participants in the Build2gether Hackathon. Developed a healthcare management platform for ASHA workers and nurses to efficiently maintain and manage patient records.',
            icon: <BsTrophy />,
            type: 'hackathon',
        },
        {
            year: '2025',
            title: 'Event Organizer',
            subtitle: 'InnovoTn',
            description: 'Organized the flagship event "InnovoTn" for school students, successfully bringing together 100+ schools and 500+ participants. Managed event coordination, planning, and execution to create an engaging platform for innovation and learning.',
            icon: <BsPeople />,
            type: 'leadership',
        },
        {
            year: '2025',
            title: 'ResQNet Healthcare Platform',
            subtitle: 'Full Stack Application',
            description: 'Engineered a comprehensive healthcare ecosystem with JWT-based authentication, real-time dashboard analytics using Chart.js, role-based access control, and RESTful APIs serving 500+ medical professionals.',
            icon: <HiCode />,
            type: 'project',
        },
        {
            year: '2027',
            title: 'Expected Graduation',
            subtitle: 'B.TECH Computer Science',
            description: 'Anticipated graduation with extensive hands-on experience in full-stack development, machine learning, computer vision, and IoT integration. Demonstrated expertise through 5+ hackathons, 3 internships, and multiple production-ready projects.',
            icon: <HiBadgeCheck />,
            type: 'education',
        },
    ];

    return (
        <section className="experience-section" id="experience">
            <div className="section-header">
                <h2 className="section-title gradient-text">Experience &amp; Timeline</h2>
                <div className="title-underline"></div>
            </div>

            <div className="timeline">
                <div className="timeline-line" />
                {timeline.map((item, index) => (
                    <motion.div
                        key={index}
                        className={`timeline-item timeline-item--${index % 2 === 0 ? 'left' : 'right'}`}
                        initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                    >
                        <TimelineCard item={item} index={index} />
                        <div className="timeline-dot" />
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Experience;
