'use client';

import styles from './Header.module.css';
import { motion } from 'framer-motion';

export default function Header() {
    return (
        <header className={styles.header}>
            <a href="/" className={styles.logo} style={{ fontWeight: 700 }}>
                &lt;Shreyash <span style={{ color: 'var(--primary)' }}>Reshu</span> /&gt;
            </a>
            <nav className={styles.nav}>
                <motion.a href="#projects" className={styles.navLink} whileHover={{ y: -2 }}>Projects</motion.a>
                <motion.a href="#experience" className={styles.navLink} whileHover={{ y: -2 }}>Experience</motion.a>
                <motion.a href="#skills" className={styles.navLink} whileHover={{ y: -2 }}>Skills</motion.a>
                <motion.a href="#contact" className={styles.navLink} whileHover={{ y: -2 }}>Contact</motion.a>
                <motion.a
                    href="/resume.pdf"
                    className={styles.resumeButton}
                    whileHover={{ y: -2 }}
                >
                    Resume
                </motion.a>
            </nav>
        </header>
    );
}
