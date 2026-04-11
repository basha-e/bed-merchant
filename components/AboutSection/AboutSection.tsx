'use client';

import { motion } from 'framer-motion';
import styles from './AboutSection.module.css';

const stats = [
    { value: '30+', label: 'Years Experience' },
    { value: '10,000+', label: 'Happy Customers' },
    { value: '50+', label: 'Product Varieties' },
    { value: '100%', label: 'Quality Guaranteed' }
];

export default function AboutSection() {
    return (
        <section id="about" className={styles.section}>
            <div className="container">
                {/* Statistics */}
                <motion.div
                    className={styles.statsContainer}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            className={styles.statCard}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                        >
                            <div className={styles.statValue}>{stat.value}</div>
                            <div className={styles.statLabel}>{stat.label}</div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
