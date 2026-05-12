import { motion } from 'framer-motion';
import { SiGithub, SiLeetcode, SiGeeksforgeeks } from 'react-icons/si';
import './CodingProfiles.css';

const CodingProfiles = () => {
    const profiles = [
        {
            name: 'GitHub',
            icon: <SiGithub />,
            username: 'Pokeguy03',
            url: 'https://github.com/Pokeguy03',
            chart: 'https://ghchart.rshah.org/14b8a6/Pokeguy03',
            stats: 'https://github-readme-stats.vercel.app/api?username=Pokeguy03&show_icons=true&theme=transparent&hide_border=true&title_color=14b8a6&text_color=9ca3af&icon_color=f59e0b&bg_color=00000000',
        },
        {
            name: 'LeetCode',
            icon: <SiLeetcode />,
            username: 'Gurunath_M07',
            url: 'https://leetcode.com/u/Gurunath_M07/',
            chart: 'https://leetcard.jacoblin.cool/Gurunath_M07?theme=dark&font=Inter&ext=heatmap&border=0&radius=16',
        },
        {
            name: 'GeeksforGeeks',
            icon: <SiGeeksforgeeks />,
            username: 'gurunat05zs',
            url: 'https://www.geeksforgeeks.org/profile/gurunat05zs',
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <section className="coding-section" id="coding">
            <div className="section-header">
                <h2 className="section-title gradient-text">Coding Profiles</h2>
                <div className="title-underline"></div>
            </div>

            <motion.div
                className="coding-grid"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
            >
                {/* GitHub — full width contribution chart */}
                <motion.div variants={itemVariants} className="coding-card coding-card--wide neu-card">
                    <div className="coding-card-header">
                        <div className="coding-icon-wrap">
                            <SiGithub />
                        </div>
                        <div>
                            <h3 className="coding-platform">GitHub</h3>
                            <a href={profiles[0].url} target="_blank" rel="noopener noreferrer" className="coding-username">
                                @{profiles[0].username}
                            </a>
                        </div>
                    </div>
                    <div className="chart-container chart-wrapper">
                        <img
                            src={profiles[0].chart}
                            alt="GitHub Contribution Chart"
                            className="chart-image chart-github"
                            loading="lazy"
                            decoding="async"
                            onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling && (e.target.nextSibling.style.display = 'flex'); }}
                        />
                        <span className="chart-fallback">Chart unavailable — <a href={profiles[0].url} target="_blank" rel="noopener noreferrer">view on GitHub →</a></span>
                    </div>
                    <div className="chart-container chart-wrapper">
                        <img
                            src={profiles[0].stats}
                            alt="GitHub Stats"
                            className="chart-image chart-stats"
                            loading="lazy"
                            decoding="async"
                            onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling && (e.target.nextSibling.style.display = 'flex'); }}
                        />
                        <span className="chart-fallback">Stats unavailable — <a href={profiles[0].url} target="_blank" rel="noopener noreferrer">view on GitHub →</a></span>
                    </div>
                </motion.div>

                {/* LeetCode */}
                <motion.div variants={itemVariants} className="coding-card neu-card">
                    <div className="coding-card-header">
                        <div className="coding-icon-wrap">
                            <SiLeetcode />
                        </div>
                        <div>
                            <h3 className="coding-platform">LeetCode</h3>
                            <a href={profiles[1].url} target="_blank" rel="noopener noreferrer" className="coding-username">
                                @{profiles[1].username}
                            </a>
                        </div>
                    </div>
                    <div className="chart-container chart-wrapper">
                        <img
                            src={profiles[1].chart}
                            alt="LeetCode Stats"
                            className="chart-image"
                            loading="lazy"
                            decoding="async"
                            onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling && (e.target.nextSibling.style.display = 'flex'); }}
                        />
                        <span className="chart-fallback">Stats unavailable — <a href={profiles[1].url} target="_blank" rel="noopener noreferrer">view on LeetCode →</a></span>
                    </div>
                </motion.div>

                {/* GeeksforGeeks — improved stat display */}
                <motion.div variants={itemVariants} className="coding-card neu-card">
                    <div className="coding-card-header">
                        <div className="coding-icon-wrap coding-icon--gfg">
                            <SiGeeksforgeeks />
                        </div>
                        <div>
                            <h3 className="coding-platform">GeeksforGeeks</h3>
                            <a href={profiles[2].url} target="_blank" rel="noopener noreferrer" className="coding-username">
                                @{profiles[2].username}
                            </a>
                        </div>
                    </div>
                    <div className="gfg-profile-card">
                        <div className="gfg-stats-row">
                            <div className="gfg-stat">
                                <span className="gfg-stat-value">200+</span>
                                <span className="gfg-stat-label">Problems Solved</span>
                            </div>
                            <div className="gfg-stat">
                                <span className="gfg-stat-value">DSA</span>
                                <span className="gfg-stat-label">Focus Area</span>
                            </div>
                        </div>
                        <p className="gfg-description">Building a strong DSA foundation — arrays, trees, graphs, DP, and more.</p>
                        <a href={profiles[2].url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary gfg-btn">
                            View Full Profile →
                        </a>
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default CodingProfiles;
