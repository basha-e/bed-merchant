'use client';

import { motion } from 'framer-motion';
import styles from './CraftsmanshipSection.module.css';

const materials = [
    {
        id: 1,
        name: 'Premium White Cotton',
        description: 'Soft, breathable, and naturally hypoallergenic cotton for ultimate comfort.',
        image: '/images/cotton-white.png',
        features: ['100% Natural', 'Breathable', 'Hypoallergenic'],
        badge: 'Premium Quality'
    },
    {
        id: 2,
        name: 'Organic Cotton',
        description: 'Eco-friendly organic cotton grown without harmful pesticides or chemicals.',
        image: '/images/cotton-organic.png',
        features: ['Eco-Friendly', 'Chemical-Free', 'Sustainable'],
        badge: 'Certified Organic'
    },
    {
        id: 3,
        name: 'Luxury Cotton Blend',
        description: 'Premium blend combining softness, durability, and exceptional comfort.',
        image: '/images/cotton-luxury.png',
        features: ['Ultra-Soft', 'Durable', 'Premium Blend'],
        badge: 'Luxury Grade'
    }
];

const craftProcess = [
    {
        id: 1,
        title: 'Material Selection',
        description: 'We carefully source the finest cotton materials, ensuring quality at every step.'
    },
    {
        id: 2,
        title: 'Expert Craftsmanship',
        description: 'Skilled artisans handcraft each mattress with decades of traditional expertise.'
    },
    {
        id: 3,
        title: 'Quality Assurance',
        description: 'Every product undergoes rigorous testing to meet our premium standards.'
    },
    {
        id: 4,
        title: 'Final Inspection',
        description: 'Detailed inspection ensures perfection before delivery to your home.'
    }
];

export default function CraftsmanshipSection() {
    return (
        <section className={styles.section}>
            <div className="container">
                {/* Section Header */}
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className={styles.title}>Materials & Craftsmanship</h2>
                    <p className={styles.subtitle}>
                        Discover the premium materials and traditional craftsmanship that make our products exceptional
                    </p>
                </motion.div>

                {/* Material Cards */}
                <div className={styles.materialsGrid}>
                    {materials.map((material, index) => (
                        <motion.div
                            key={material.id}
                            className={styles.materialCard}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            whileHover={{ y: -8 }}
                        >
                            <div className={styles.imageContainer}>
                                <img
                                    src={material.image}
                                    alt={material.name}
                                    className={styles.materialImage}
                                />
                                <span className={styles.badge}>{material.badge}</span>
                            </div>
                            <div className={styles.cardContent}>
                                <h3 className={styles.materialName}>{material.name}</h3>
                                <p className={styles.materialDescription}>{material.description}</p>
                                <div className={styles.features}>
                                    {material.features.map((feature, idx) => (
                                        <span key={idx} className={styles.featureTag}>
                                            {feature}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Craftsmanship Process */}
                <motion.div
                    className={styles.processSection}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    <h3 className={styles.processTitle}>Our Crafting Process</h3>
                    <div className={styles.processGrid}>
                        {craftProcess.map((step, index) => (
                            <motion.div
                                key={step.id}
                                className={styles.processCard}
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <div className={styles.stepNumber}>{step.id}</div>
                                <div className={styles.stepContent}>
                                    <h4 className={styles.stepTitle}>{step.title}</h4>
                                    <p className={styles.stepDescription}>{step.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Quality Commitment */}
                <motion.div
                    className={styles.commitment}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <div className={styles.commitmentContent}>
                        <h3 className={styles.commitmentTitle}>Our Quality Commitment</h3>
                        <p className={styles.commitmentText}>
                            Every Babu Beds product is crafted with meticulous attention to detail,
                            combining traditional techniques with modern quality standards. We use only
                            the finest materials and employ skilled artisans who take pride in their work.
                        </p>
                        <div className={styles.certifications}>
                            <div className={styles.certBadge}>✓ Quality Tested</div>
                            <div className={styles.certBadge}>✓ Eco-Friendly</div>
                            <div className={styles.certBadge}>✓ Handcrafted</div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
