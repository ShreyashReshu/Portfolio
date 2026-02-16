'use client';

import { portfolioData } from '@/lib/data';
import styles from './Projects.module.css';
import { motion } from 'framer-motion';
import { Folder, Github, ExternalLink, Video } from 'lucide-react';

export default function Projects() {
    return (
        <section className={styles.section} id="projects">
            <motion.h2
                className={styles.heading}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
            >
                Some Things I&apos;ve Built
            </motion.h2>
            <div className={styles.grid}>
                {portfolioData.projects.map((project, index) => (
                    <motion.div
                        key={index}
                        className={styles.card}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <header>
                            <div className={styles.header}>
                                <Folder className={styles.folder} size={40} strokeWidth={1.5} />
                                <div className={styles.links}>
                                    {project.links.github && (
                                        <a href={project.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Link">
                                            <Github className={styles.icon} />
                                        </a>
                                    )}
                                    {/* Access live property safely if it exists */}
                                    {'live' in project.links && (project.links as Record<string, string>).live && (
                                        <a href={(project.links as Record<string, string>).live} target="_blank" rel="noopener noreferrer" aria-label="Live Demo">
                                            <ExternalLink className={styles.icon} />
                                        </a>
                                    )}
                                    {'video' in project.links && (project.links as Record<string, string>).video && (
                                        <a href={(project.links as Record<string, string>).video} target="_blank" rel="noopener noreferrer" aria-label="Video Demo">
                                            <Video className={styles.icon} />
                                        </a>
                                    )}
                                </div>
                            </div>
                            <h3 className={styles.title}>{project.title}</h3>
                            <div className={styles.description}>
                                <p>{project.description[0]}</p> {/* Show first point only for cleaner card, or all? Cards usually summary. */}
                                {/* Let's show all but maybe truncated if too long. For now, full. */}
                            </div>
                        </header>
                        <ul className={styles.techList}>
                            {project.techStack.map((tech, i) => (
                                <li key={i} className={styles.techItem}>{tech}</li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
