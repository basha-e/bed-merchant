'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../ProductCard/ProductCard';
import styles from './ProductCatalog.module.css';
import type { Product } from '@/lib/types';

interface ProductCatalogProps {
    products: Product[];
}

export default function ProductCatalog({ products }: ProductCatalogProps) {
    const [selectedCategory, setSelectedCategory] = useState('all');

    // Extract unique categories from products
    const categories = useMemo(() => {
        const uniqueCategories = Array.from(new Set(products.map(p => p.category)));
        return ['all', ...uniqueCategories];
    }, [products]);

    const filteredProducts = selectedCategory === 'all'
        ? products
        : products.filter(product => product.category === selectedCategory);

    // Category display names
    const getCategoryDisplay = (category: string) => {
        if (category === 'all') return 'All';
        return category.charAt(0).toUpperCase() + category.slice(1);
    };

    return (
        <section id="products" className={styles.catalog}>
            <div className={styles.container}>
                {/* Section Header */}
                <motion.div
                    className={styles.header}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className={styles.title}>Our Collection</h2>
                    <p className={styles.subtitle}>
                        Explore our curated selection of premium bedding crafted with care and precision.
                        Each piece is designed to bring comfort and elegance to your home.
                    </p>
                </motion.div>

                {/* Category Filter */}
                <motion.div
                    className={styles.filterContainer}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    {categories.map((category) => (
                        <button
                            key={category}
                            className={`${styles.filterButton} ${selectedCategory === category ? styles.active : ''
                                }`}
                            onClick={() => setSelectedCategory(category)}
                        >
                            {getCategoryDisplay(category)}
                        </button>
                    ))}
                </motion.div>

                {/* Product Grid */}
                <motion.div
                    className={styles.grid}
                    layout
                >
                    {filteredProducts.map((product, index) => (
                        <motion.div
                            key={product._id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            layout
                        >
                            <ProductCard product={product} />
                        </motion.div>
                    ))}
                </motion.div>

                {/* Custom Quote CTA */}
                <motion.div
                    className={styles.ctaSection}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h3 className={styles.ctaTitle}>Need Something Custom?</h3>
                    <p className={styles.ctaText}>
                        We specialize in creating bespoke bedding tailored to your exact specifications.
                    </p>
                    <a href="#customize" className={styles.ctaButton}>
                        Start Custom Design
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
