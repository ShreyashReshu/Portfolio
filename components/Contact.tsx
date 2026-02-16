'use client';

import { useState } from 'react';
import { portfolioData } from '@/lib/data';
import styles from './Contact.module.css';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Code2, Send } from 'lucide-react';

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');

        try {
            const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';
            const res = await fetch(`${apiUrl}/api/contact`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error(error);
            setStatus('error');
        }
    };

    return (
        <section className={styles.section} id="contact">
            <motion.p
                style={{ color: 'var(--primary)', fontFamily: 'var(--font-heading)', marginBottom: '1rem' }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
            >
                What&apos;s Next?
            </motion.p>
            <motion.h2
                className={styles.heading}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
            >
                Get In Touch
            </motion.h2>
            <motion.p
                className={styles.text}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
            >
                I&apos;m currently looking for new opportunities. Whether you have a question or just want to say hi, send me a message!
            </motion.p>

            <motion.form
                className={styles.form}
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
            >
                <input
                    type="text"
                    placeholder="Name"
                    className={styles.input}
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                <input
                    type="email"
                    placeholder="Email"
                    className={styles.input}
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
                <textarea
                    placeholder="Message"
                    className={styles.textarea}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
                <button type="submit" className={styles.button} disabled={status === 'sending'}>
                    {status === 'sending' ? 'Sending...' : 'Send Message'} <Send size={16} style={{ display: 'inline', marginLeft: '8px' }} />
                </button>
                {status === 'success' && <p style={{ color: 'green', marginTop: '10px' }}>Message sent successfully!</p>}
                {status === 'error' && <p style={{ color: 'red', marginTop: '10px' }}>Failed to send message. Please try again.</p>}
            </motion.form>

            <motion.div
                className={styles.links}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
            >
                <a href={portfolioData.personalInfo.github} className={styles.link} target="_blank" rel="noopener noreferrer">
                    <Github size={24} /> GitHub
                </a>
                <a href={portfolioData.personalInfo.linkedin} className={styles.link} target="_blank" rel="noopener noreferrer">
                    <Linkedin size={24} /> LinkedIn
                </a>
                <a href={`mailto:${portfolioData.personalInfo.email}`} className={styles.link}>
                    <Mail size={24} /> Email
                </a>
                {(portfolioData.personalInfo as any).leetcode && (
                    <a href={(portfolioData.personalInfo as any).leetcode} className={styles.link} target="_blank" rel="noopener noreferrer">
                        <Code2 size={24} /> LeetCode
                    </a>
                )}
            </motion.div>
        </section>
    );
}
