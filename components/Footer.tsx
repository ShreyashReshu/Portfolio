'use client';

import { Github, Linkedin, Mail } from 'lucide-react';
import styles from './Footer.module.css';
import { portfolioData } from '@/lib/data';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.icons}>
                <a href={portfolioData.personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <Github size={24} />
                </a>
                <a href={portfolioData.personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <Linkedin size={24} />
                </a>
                <a href={`mailto:${portfolioData.personalInfo.email}`} aria-label="Email">
                    <Mail size={24} />
                </a>
            </div>
            <p style={{ marginBottom: '0.5rem' }}>Designed & Built by Shreyash Reshu</p>
            <p style={{ opacity: 0.5 }}>© {new Date().getFullYear()}</p>
        </footer>
    );
}
