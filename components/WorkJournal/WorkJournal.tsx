'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Reveal from '@/components/ui/Reveal';
import type { GalleryLayout, WorkPhoto } from '@/lib/site-media';
import styles from './WorkJournal.module.css';

export default function WorkJournal({ photos, layout, categories }: { photos: WorkPhoto[]; layout: GalleryLayout; categories: string[] }) {
    const [activePhoto, setActivePhoto] = useState<WorkPhoto | null>(null);
    const [selectedCategory, setSelectedCategory] = useState('All');
    const dialogRef = useRef<HTMLDialogElement>(null);
    const visiblePhotos = photos.filter((photo) => photo.visible && (selectedCategory === 'All' || photo.category === selectedCategory));

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (activePhoto && !dialog.open) dialog.showModal();
        if (!activePhoto && dialog.open) dialog.close();
    }, [activePhoto]);

    return (
        <section id="our-work" className={styles.section} aria-labelledby="work-title">
            <div className={`container ${styles.container}`}>
                <Reveal>
                    <header className={styles.header}>
                        <div>
                            <p className={styles.eyebrow}>REAL ROOMS · REAL WORK</p>
                            <h2 id="work-title" className={styles.title}>A look at <em>the work.</em></h2>
                        </div>
                        <p className={styles.intro}>A growing collection of patterns and pieces from the shop.</p>
                    </header>
                </Reveal>
                {categories.length > 1 && (
                    <nav className={styles.filters} aria-label="Filter work photos">
                        <button type="button" className={selectedCategory === 'All' ? styles.selectedFilter : ''} onClick={() => setSelectedCategory('All')}>All work</button>
                        {categories.map((category) => <button type="button" key={category} className={selectedCategory === category ? styles.selectedFilter : ''} onClick={() => setSelectedCategory(category)}>{category}</button>)}
                    </nav>
                )}
                <div className={`${styles.gallery} ${styles[layout]}`}>
                    {visiblePhotos.map((photo, index) => {
                        const isFeature = layout === 'mosaic' && (photo.featured || (!visiblePhotos.some((item) => item.featured) && index === 0));
                        const sizeClass = isFeature ? styles.feature : layout === 'mosaic' && index % 2 ? styles.tall : layout === 'mosaic' ? styles.small : '';
                        return (
                            <Reveal key={photo.id} delay={(index % 3) * 0.08} className={`${styles.tile} ${sizeClass}`}>
                                <button type="button" className={styles.photoButton} onClick={() => setActivePhoto(photo)} aria-label={`View larger photo: ${photo.caption}`}>
                                    <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 48rem) 100vw, 50vw" className={styles.photo} style={{ objectPosition: photo.position }} />
                                    <span className={styles.photoShade} />
                                    <span className={styles.photoCaption}>
                                        <span className={styles.photoNumber}>{String(index + 1).padStart(2, '0')}</span>
                                        <span>{photo.caption}</span>
                                        <span className={styles.zoomIcon} aria-hidden="true">↗</span>
                                    </span>
                                </button>
                            </Reveal>
                        );
                    })}
                    {visiblePhotos.length === 0 && <p className={styles.emptyMessage}>More work photos coming soon.</p>}
                </div>
            </div>
            <dialog ref={dialogRef} className={styles.lightbox} aria-label={activePhoto?.caption ?? 'Work photo'} onCancel={() => setActivePhoto(null)} onClick={(event) => { if (event.target === event.currentTarget) setActivePhoto(null); }} onClose={() => setActivePhoto(null)}>
                {activePhoto && (
                    <div className={styles.lightboxContent}>
                        <div className={styles.lightboxHeader}>
                            <p>{activePhoto.caption}</p>
                            <button type="button" className={styles.closeButton} onClick={() => setActivePhoto(null)} aria-label="Close photo">×</button>
                        </div>
                        <div className={styles.lightboxImage}>
                            <Image src={activePhoto.src} alt={activePhoto.alt} fill sizes="90vw" className={styles.photo} style={{ objectPosition: activePhoto.position }} />
                        </div>
                    </div>
                )}
            </dialog>
        </section>
    );
}
