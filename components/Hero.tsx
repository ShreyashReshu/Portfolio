'use client';

import { motion } from 'framer-motion';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero} id="hero">
            <motion.p
                className={styles.greeting}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                Hi, my name is
            </motion.p>
            <motion.h1
                className={styles.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                Shreyash Reshu.
            </motion.h1>
            <motion.h2
                className={styles.subtitle}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
            >
                I ensure <span className={styles.nameHighlight}>Digital Excellence.</span>
            </motion.h2>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                style={{ maxWidth: '600px', marginBottom: '3rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}
            >
                <p>
                    I am a Full Stack Developer specializing in building exceptional digital experiences.
                    Currently co-founding <strong>GharKiBai</strong> and delivering enterprise solutions with Java, Spring Boot, and React.
                </p>
            </motion.div>
            <motion.div
                className={styles.actions}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
            >
                <a href="#projects" className={styles.buttonPrimary}>Check out my work!</a>
                <a href="#contact" className={styles.buttonSecondary}>Contact Me</a>
            </motion.div>
        </section>
    );
}
