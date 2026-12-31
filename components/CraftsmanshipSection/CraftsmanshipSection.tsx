import Image from 'next/image';
import Reveal from '@/components/ui/Reveal';
import type { ClothPhoto } from '@/lib/site-media';
import styles from './CraftsmanshipSection.module.css';

export default function CraftsmanshipSection({ cloths }: { cloths: ClothPhoto[] }) {
    const visibleCloths = cloths.filter((cloth) => cloth.visible);

    return (
        <section id="materials" className={styles.section}>
            <div className={`container ${styles.container}`}>
                <Reveal>
                    <header className={styles.header}>
                        <div>
                            <p className={styles.eyebrow}>A CLOSER LOOK</p>
                            <h2 className={styles.title}>Materials, <em>in focus.</em></h2>
                        </div>
                        <p className={styles.intro}>Explore the cloth varieties available for your bedding.</p>
                    </header>
                </Reveal>
                <div className={styles.materialList}>
                    {visibleCloths.map((material, index) => (
                        <Reveal key={material.id} delay={(index % 3) * 0.08}>
                            <article className={styles.materialCard}>
                                <div className={styles.materialVisual}>
                                    <Image src={material.src} alt={material.alt} fill sizes="(max-width: 48rem) 90vw, 33vw" className={styles.materialImage} style={{ objectPosition: material.position }} />
                                    <span className={styles.materialIndex}>{String(index + 1).padStart(2, '0')}</span>
                                </div>
                                <div className={styles.materialInfo}>
                                    <h3 className={styles.materialName}>{material.name}</h3>
                                    {material.description && <p className={styles.materialDescription}>{material.description}</p>}
                                    <div className={styles.materialMeta}>
                                        {material.pricePerMeter !== null && <span className={styles.materialPrice}>₹{material.pricePerMeter.toLocaleString('en-IN')} / metre</span>}
                                        <span aria-hidden="true">↗</span>
                                    </div>
                                </div>
                            </article>
                        </Reveal>
                    ))}
                    {visibleCloths.length === 0 && <p className={styles.emptyMessage}>Cloth photos will appear here.</p>}
                </div>
            </div>
        </section>
    );
}
