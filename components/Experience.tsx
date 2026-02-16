'use client';

import { portfolioData } from '@/lib/data';
import styles from './Experience.module.css';
import { motion } from 'framer-motion';

export default function Experience() {
    const experiences = [...portfolioData.experience, ...portfolioData.training];

    return (
        <section className={styles.section} id="experience">
            <motion.h2
                className={styles.heading}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
            >
                Where I&apos;ve Worked
            </motion.h2>
            <div className={styles.container}>
                {experiences.map((exp, index) => (
                    <motion.div
                        key={index}
                        className={styles.item}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                    >
                        <div className={styles.header}>
                            <h3 className={styles.role}>
                                {exp.role} <span className={styles.company}>@ {exp.company}</span>
                            </h3>
                            <span className={styles.duration}>{exp.duration} | {exp.location}</span>
                        </div>
                        <ul className={styles.list}>
                            {exp.description.map((desc, i) => (
                                <li key={i} className={styles.listItem}>{desc}</li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
