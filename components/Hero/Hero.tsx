'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import type { ImagePosition } from '@/lib/site-media';
import styles from './Hero.module.css';

export default function Hero({ image, position }: { image: string; position: ImagePosition }) {
    const reduceMotion = useReducedMotion();

    return (
        <section className={styles.hero} aria-labelledby="hero-title">
            <div className={styles.inner}>
                <motion.div className={styles.copy} initial={reduceMotion ? false : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}>
                    <p className={styles.eyebrow}>BABU BEDS <span /> BEDDING &amp; MATTRESSES</p>
                    <h1 id="hero-title" className={styles.title}>A bed that feels <em>like yours.</em></h1>
                    <p className={styles.description}>Patterns, fabrics, and made-to-fit bedding for the way you live.</p>
                    <div className={styles.actions}>
                        <Link href="#our-work" className={styles.primaryAction}>See the work <span aria-hidden="true">↗</span></Link>
                        <Link href="/quote" className={styles.secondaryAction}>Get a quote</Link>
                    </div>
                </motion.div>
                <motion.div className={styles.visual} initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduceMotion ? 0 : 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}>
                    <Image src={image} alt="Bedding shown in the selected hero photo" fill priority sizes="(max-width: 48rem) 100vw, 52vw" className={styles.heroImage} style={{ objectPosition: position }} />
                    <div className={styles.imageNote}><span className={styles.noteMark}>01</span><span>Made to feel at home</span></div>
                    <span className={styles.imageOrb} aria-hidden="true">B</span>
                </motion.div>
            </div>
            <a className={styles.scrollCue} href="#our-work"><span /> Scroll to explore</a>
        </section>
    );
}
