'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './ProductCard.module.css';
import type { Product } from '@/lib/types';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <motion.div
            className={styles.card}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.3 }}
        >
            {/* Product Image */}
            <div className={styles.imageContainer}>
                <div className={styles.imagePlaceholder}>
                    <span className={styles.placeholderIcon}>🛏️</span>
                    <span className={styles.placeholderText}>{product.category}</span>
                </div>
                <div className={styles.categoryBadge}>{product.category}</div>
            </div>

            {/* Product Info */}
            <div className={styles.content}>
                <h3 className={styles.name}>{product.name}</h3>
                <p className={styles.description}>{product.description}</p>

                {/* Features */}
                <div className={styles.features}>
                    {product.features.map((feature, index) => (
                        <span key={index} className={styles.feature}>
                            {feature}
                        </span>
                    ))}
                </div>

                {/* Actions */}
                <div className={styles.actions}>
                    <button className={styles.btnPrimary}>View Details</button>
                    <button className={styles.btnSecondary}>Customize</button>
                </div>
            </div>
        </motion.div>
    );
}
