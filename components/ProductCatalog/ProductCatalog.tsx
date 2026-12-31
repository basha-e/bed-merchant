'use client';

import { useState, useMemo } from 'react';
import ProductCard from '../ProductCard/ProductCard';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import Reveal from '@/components/ui/Reveal';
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
                <Reveal>
                    <div className={styles.header}>
                        <div>
                            <p className={styles.eyebrow}>FIND YOUR STARTING POINT</p>
                            <h2 className={styles.title}>Made for the way you rest.</h2>
                        </div>
                        <p className={styles.intro}>Browse the collection, then make it your own.</p>
                    </div>
                </Reveal>

                <ToggleGroup
                    aria-label="Filter products by category"
                    value={[selectedCategory]}
                    onValueChange={(value) => setSelectedCategory(value[0] ?? 'all')}
                    className={styles.filterContainer}
                >
                    {categories.map((category) => (
                        <ToggleGroupItem
                            key={category}
                            value={category}
                            variant="outline"
                            className={`${styles.filterButton} ${selectedCategory === category ? styles.active : ''}`}
                        >
                            {getCategoryDisplay(category)}
                        </ToggleGroupItem>
                    ))}
                </ToggleGroup>

                <div className={styles.grid}>
                    {filteredProducts.map((product, index) => (
                        <Reveal key={product._id} delay={(index % 3) * 0.06}>
                            <ProductCard product={product} />
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
