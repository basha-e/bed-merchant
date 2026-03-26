'use client';

import { motion } from 'framer-motion';
import styles from './AboutSection.module.css';

const values = [
    {
        id: 1,
        icon: '🌿',
        title: 'Natural Materials',
        description: 'We use only the finest natural cotton and eco-friendly materials.'
    },
    {
        id: 2,
        icon: '✨',
        title: 'Premium Quality',
        description: 'Every product meets our rigorous quality standards for excellence.'
    },
    {
        id: 3,
        icon: '🤝',
        title: 'Customer First',
        description: 'Your comfort and satisfaction are at the heart of everything we do.'
    },
    {
        id: 4,
        icon: '♻️',
        title: 'Sustainable',
        description: 'Committed to environmentally responsible manufacturing practices.'
    }
];

const timeline = [
    {
        year: '1995',
        title: 'The Beginning',
        description: 'Started with a vision to bring quality cotton bedding to every home.'
    },
    {
        year: '2005',
        title: 'Expansion',
        description: 'Expanded our product line and opened our first dedicated showroom.'
    },
    {
        year: '2015',
        title: 'Innovation',
        description: 'Introduced custom mattress design service with precise calculations.'
    },
    {
        year: '2025',
        title: 'Digital Era',
        description: 'Launched our digital showroom to serve customers nationwide.'
    }
];

const stats = [
    { value: '30+', label: 'Years Experience' },
    { value: '10,000+', label: 'Happy Customers' },
    { value: '50+', label: 'Product Varieties' },
    { value: '100%', label: 'Quality Guaranteed' }
];

export default function AboutSection() {
    return (
        <section className={styles.section}>
            <div className="container">
                {/* Hero Statement */}
                <motion.div
                    className={styles.hero}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className={styles.heroContent}>
                        <h2 className={styles.heroTitle}>
                            Crafting Comfort for <span className={styles.highlight}>Three Decades</span>
                        </h2>
                        <p className={styles.heroText}>
                            At Babu Beds, we believe that quality sleep begins with quality materials.
                            For over 30 years, we've been handcrafting premium cotton mattresses and bedding
                            that combine traditional craftsmanship with modern comfort standards.
                        </p>
                    </div>
                    <div className={styles.heroImage}>
                        <img src="/images/about-hero.png" alt="Babu Beds Showroom" />
                    </div>
                </motion.div>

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

                {/* Our Story Timeline */}
                <motion.div
                    className={styles.timelineSection}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h3 className={styles.sectionTitle}>Our Journey</h3>
                    <div className={styles.timeline}>
                        {timeline.map((item, index) => (
                            <motion.div
                                key={item.year}
                                className={styles.timelineItem}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.15 }}
                            >
                                <div className={styles.timelineYear}>{item.year}</div>
                                <div className={styles.timelineContent}>
                                    <h4 className={styles.timelineTitle}>{item.title}</h4>
                                    <p className={styles.timelineDescription}>{item.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Core Values */}
                <motion.div
                    className={styles.valuesSection}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h3 className={styles.sectionTitle}>Our Values</h3>
                    <div className={styles.valuesGrid}>
                        {values.map((value, index) => (
                            <motion.div
                                key={value.id}
                                className={styles.valueCard}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -8 }}
                            >
                                <div className={styles.valueIcon}>{value.icon}</div>
                                <h4 className={styles.valueTitle}>{value.title}</h4>
                                <p className={styles.valueDescription}>{value.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Mission Statement */}
                <motion.div
                    className={styles.mission}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h3 className={styles.missionTitle}>Our Mission</h3>
                    <p className={styles.missionText}>
                        To provide every customer with the perfect sleep experience through premium,
                        handcrafted cotton bedding that combines traditional craftsmanship, natural materials,
                        and personalized service. We're committed to quality, sustainability, and your comfort.
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
