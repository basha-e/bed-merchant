import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import styles from './ProductCard.module.css';
import type { Product } from '@/lib/types';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    return (
        <Card className={styles.card}>
            <CardContent className={styles.content}>
                <div className={styles.cardTop}>
                    <Badge variant="outline" className={styles.categoryBadge}>{product.category}</Badge>
                    <span className={styles.serial}>{product._id.padStart(2, '0')}</span>
                </div>
                <span className={styles.pattern} aria-hidden="true" />
                <h3 className={styles.name}>{product.name}</h3>
                <p className={styles.price}>₹{product.price.toLocaleString('en-IN')}</p>
                <div className={styles.actions}>
                    <Link href="/quote" className={styles.actionLink}>Get a quote <ArrowUpRight size={16} aria-hidden="true" /></Link>
                </div>
            </CardContent>
        </Card>
    );
}
