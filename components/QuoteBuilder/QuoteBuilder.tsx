'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Check } from 'lucide-react';
import type { ClothPhoto, FillMaterial } from '@/lib/site-media';
import styles from './QuoteBuilder.module.css';

const sizes = [
    { id: 'single', name: 'Single', dimensions: '36 × 72 in' },
    { id: 'double', name: 'Double', dimensions: '48 × 72 in' },
    { id: 'queen', name: 'Queen', dimensions: '60 × 78 in' },
    { id: 'king', name: 'King', dimensions: '72 × 78 in' },
];

function price(value: number | null, unit: string) {
    return value === null ? 'Price on request' : `₹${value.toLocaleString('en-IN')} / ${unit}`;
}

export default function QuoteBuilder({ cloths, fillings }: { cloths: ClothPhoto[]; fillings: FillMaterial[] }) {
    const [size, setSize] = useState('');
    const [customWidth, setCustomWidth] = useState('');
    const [customLength, setCustomLength] = useState('');
    const [clothId, setClothId] = useState('');
    const [fillingId, setFillingId] = useState('');

    const visibleCloths = useMemo(() => cloths.filter((cloth) => cloth.visible), [cloths]);
    const visibleFillings = useMemo(() => fillings.filter((filling) => filling.visible), [fillings]);
    const selectedCloth = visibleCloths.find((cloth) => cloth.id === clothId);
    const selectedFilling = visibleFillings.find((filling) => filling.id === fillingId);
    const selectedSize = sizes.find((item) => item.id === size);
    const customDimensions = size === 'custom' && customWidth && customLength ? `${customWidth} × ${customLength} in` : '';
    const sizeLabel = selectedSize ? `${selectedSize.name} · ${selectedSize.dimensions}` : customDimensions ? `Custom · ${customDimensions}` : '';
    const customSizeValid = size !== 'custom' || (Number(customWidth) >= 1 && Number(customLength) >= 1);
    const canRequest = Boolean(size && customSizeValid && selectedCloth && selectedFilling);

    const message = [
        'Hi, I would like a mattress quote.',
        `Size: ${sizeLabel || 'Not selected'}`,
        `Fabric: ${selectedCloth?.name ?? 'Not selected'} (${selectedCloth ? price(selectedCloth.pricePerMeter, 'metre') : 'not selected'})`,
        `Filling: ${selectedFilling?.name ?? 'Not selected'} (${selectedFilling ? price(selectedFilling.pricePerKg, 'kg') : 'not selected'})`,
        'Please confirm the final price and availability.',
    ].join('\n');
    const quoteHref = `https://wa.me/918197471925?text=${encodeURIComponent(message)}`;

    return (
        <main className={styles.page}>
            <div className={styles.shell}>
                <header className={styles.intro}>
                    <p className={styles.eyebrow}>MADE AROUND YOUR CHOICES</p>
                    <h1>Get a quote, <em>made for you.</em></h1>
                    <p>Choose a size, fabric, and filling. We’ll help you with the final quote.</p>
                </header>

                <div className={styles.builder}>
                    <div className={styles.choices}>
                        <section className={styles.choiceSection} aria-labelledby="size-title">
                            <div className={styles.sectionHeading}><span>01</span><div><h2 id="size-title">Choose a size</h2><p>Select a starting size, or enter your own dimensions.</p></div></div>
                            <div className={styles.sizeGrid}>
                                {sizes.map((item) => (
                                    <button type="button" key={item.id} className={`${styles.sizeCard} ${size === item.id ? styles.selected : ''}`} aria-pressed={size === item.id} onClick={() => setSize(item.id)}>
                                        <strong>{item.name}</strong><span>{item.dimensions}</span>{size === item.id && <Check size={17} aria-hidden="true" />}
                                    </button>
                                ))}
                            </div>
                            <button type="button" className={`${styles.customSize} ${size === 'custom' ? styles.customSelected : ''}`} aria-pressed={size === 'custom'} onClick={() => setSize('custom')}>Custom dimensions</button>
                            {size === 'custom' && <div className={styles.dimensionFields}><label>Width (in)<input type="number" min="1" value={customWidth} onChange={(event) => setCustomWidth(event.target.value)} /></label><label>Length (in)<input type="number" min="1" value={customLength} onChange={(event) => setCustomLength(event.target.value)} /></label></div>}
                        </section>

                        <section className={styles.choiceSection} aria-labelledby="cloth-title">
                            <div className={styles.sectionHeading}><span>02</span><div><h2 id="cloth-title">Choose your fabric</h2><p>See the available cloth and its price per metre.</p></div></div>
                            <div className={styles.materialGrid}>
                                {visibleCloths.map((cloth) => (
                                    <button type="button" key={cloth.id} className={`${styles.materialCard} ${clothId === cloth.id ? styles.selected : ''}`} aria-pressed={clothId === cloth.id} onClick={() => setClothId(cloth.id)}>
                                        <span className={styles.materialImage}>{cloth.src && <Image src={cloth.src} alt={cloth.alt || cloth.name} fill sizes="(max-width: 48rem) 86vw, 28vw" style={{ objectPosition: cloth.position }} />}{clothId === cloth.id && <span className={styles.selectedMark}><Check size={17} aria-hidden="true" /></span>}</span>
                                        <span className={styles.materialDetails}><strong>{cloth.name}</strong>{cloth.description && <span className={styles.description}>{cloth.description}</span>}<span className={styles.price}>{price(cloth.pricePerMeter, 'metre')}</span></span>
                                    </button>
                                ))}
                                {visibleCloths.length === 0 && <p className={styles.empty}>Fabric choices will appear here when the owner adds them.</p>}
                            </div>
                        </section>

                        <section className={styles.choiceSection} aria-labelledby="filling-title">
                            <div className={styles.sectionHeading}><span>03</span><div><h2 id="filling-title">Choose the filling</h2><p>Compare the feel and price per kilogram.</p></div></div>
                            <div className={styles.materialGrid}>
                                {visibleFillings.map((filling) => (
                                    <button type="button" key={filling.id} className={`${styles.materialCard} ${fillingId === filling.id ? styles.selected : ''}`} aria-pressed={fillingId === filling.id} onClick={() => setFillingId(filling.id)}>
                                        <span className={styles.materialImage}>{filling.src ? <Image src={filling.src} alt={filling.alt || filling.name} fill sizes="(max-width: 48rem) 86vw, 28vw" style={{ objectPosition: filling.position }} /> : <span className={styles.imagePending}>Photo coming soon</span>}{fillingId === filling.id && <span className={styles.selectedMark}><Check size={17} aria-hidden="true" /></span>}</span>
                                        <span className={styles.materialDetails}><strong>{filling.name}</strong><span className={styles.description}>{filling.description}</span><span className={styles.price}>{price(filling.pricePerKg, 'kg')}</span></span>
                                    </button>
                                ))}
                                {visibleFillings.length === 0 && <p className={styles.empty}>Filling choices will appear here when the owner adds them.</p>}
                            </div>
                        </section>
                    </div>

                    <aside className={styles.summary} aria-labelledby="summary-title">
                        <p className={styles.summaryEyebrow}>YOUR SELECTION</p>
                        <h2 id="summary-title">Quote details</h2>
                        <dl className={styles.summaryList}>
                            <div><dt>Size</dt><dd>{sizeLabel || 'Choose a size'}</dd></div>
                            <div><dt>Fabric</dt><dd>{selectedCloth ? <>{selectedCloth.name}<small>{price(selectedCloth.pricePerMeter, 'metre')}</small></> : 'Choose a fabric'}</dd></div>
                            <div><dt>Filling</dt><dd>{selectedFilling ? <>{selectedFilling.name}<small>{price(selectedFilling.pricePerKg, 'kg')}</small></> : 'Choose a filling'}</dd></div>
                        </dl>
                        <p className={styles.summaryNote}>Material rates are shown by unit. The shop will confirm the final mattress price based on your size and requirements.</p>
                        <a className={`${styles.requestButton} ${!canRequest ? styles.disabledButton : ''}`} href={canRequest ? quoteHref : undefined} target={canRequest ? '_blank' : undefined} rel={canRequest ? 'noreferrer' : undefined} aria-disabled={!canRequest} onClick={(event) => { if (!canRequest) event.preventDefault(); }}>
                            Ask for a quote <ArrowUpRight size={17} aria-hidden="true" />
                        </a>
                        <p className={styles.whatsappNote}>Your selected options will be included in a WhatsApp message.</p>
                    </aside>
                </div>
            </div>
        </main>
    );
}
