'use client';

import { portfolioData } from '@/lib/data';
import styles from './Skills.module.css';
import { motion } from 'framer-motion';

export default function Skills() {
    const sections = [
        { title: 'Languages', items: portfolioData.skills.languages },
        { title: 'Backend', items: portfolioData.skills.backend },
        { title: 'Frontend', items: portfolioData.skills.frontend },
        { title: 'Databases', items: portfolioData.skills.databases },
        { title: 'Security', items: portfolioData.skills.security },
        { title: 'Cloud & DevOps', items: portfolioData.skills.cloudDevOps },
        { title: 'Testing & Tools', items: portfolioData.skills.testingTools },
        { title: 'Core CS', items: portfolioData.skills.coreCS }
    ];

    return (
        <section className={styles.section} id="skills">
            <div className={styles.heading}>SKILLS</div>
            <div className={styles.grid}>
                {sections.map((section, index) => (
                    <motion.div
                        key={index}
                        className={styles.category}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <h3 className={styles.title}>{section.title}</h3>
                        <div className={styles.list}>
                            {section.items.map((skill, i) => (
                                <span key={i} className={styles.badge}>{skill}</span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
