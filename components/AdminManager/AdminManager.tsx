'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import type { ClothPhoto, FillMaterial, GalleryLayout, ImagePosition, SiteMediaContent, WorkPhoto } from '@/lib/site-media';
import styles from './AdminManager.module.css';

interface AdminManagerProps {
    initialContent: SiteMediaContent;
    storageMode: 'blob' | 'local' | 'unconfigured';
}

const layouts: { id: GalleryLayout; title: string; detail: string }[] = [
    { id: 'mosaic', title: 'Editorial', detail: 'One feature, mixed tiles' },
    { id: 'grid', title: 'Even grid', detail: 'Same size for every photo' },
    { id: 'strip', title: 'Photo strip', detail: 'Sideways scroll gallery' },
];

const positions: { value: ImagePosition; label: string }[] = [
    { value: 'center', label: 'Center crop' },
    { value: 'top', label: 'Top' },
    { value: 'bottom', label: 'Bottom' },
    { value: 'left', label: 'Left' },
    { value: 'right', label: 'Right' },
];

async function prepareImage(file: File) {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext('2d');
    if (!context) throw new Error('This browser could not prepare the photo.');
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();

    const result = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error('This photo could not be prepared.')), 'image/webp', 0.82);
    });
    if (result.size > 3_300_000) throw new Error('This image is still large. Try a smaller photo.');
    return new File([result], `${file.name.replace(/\.[^.]+$/, '')}.webp`, { type: 'image/webp' });
}

async function uploadImage(file: File) {
    const prepared = await prepareImage(file);
    const body = new FormData();
    body.set('image', prepared);
    const response = await fetch('/api/admin/upload', { method: 'POST', body });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error ?? 'Upload failed.');
    return result.src as string;
}

function moveItem<T>(items: T[], index: number, delta: number) {
    const next = [...items];
    const target = index + delta;
    if (target < 0 || target >= next.length) return next;
    [next[index], next[target]] = [next[target], next[index]];
    return next;
}

export default function AdminManager({ initialContent, storageMode }: AdminManagerProps) {
    const [content, setContent] = useState(initialContent);
    const [tab, setTab] = useState<'work' | 'hero' | 'cloth' | 'fill'>('work');
    const [dirty, setDirty] = useState(false);
    const [busy, setBusy] = useState(false);
    const [notice, setNotice] = useState('');
    const [error, setError] = useState('');
    const [categoryName, setCategoryName] = useState('');
    const [mobilePreview, setMobilePreview] = useState(false);
    const router = useRouter();

    const visibleWork = useMemo(() => content.workPhotos.filter((photo) => photo.visible), [content.workPhotos]);
    const allImages = [...content.workPhotos, ...content.clothPhotos, ...content.fillMaterials.filter((material): material is FillMaterial & { src: string } => material.src !== null)];

    function update(next: SiteMediaContent) {
        setContent(next);
        setDirty(true);
        setNotice('');
        setError('');
    }

    async function publish() {
        setBusy(true);
        setError('');
        setNotice('');
        try {
            const response = await fetch('/api/admin/content', {
                method: 'PUT',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify(content),
            });
            const result = await response.json();
            if (!response.ok) throw new Error(result.error ?? 'Changes could not be published.');
            setDirty(false);
            setNotice('Published. The public site will use these updates on its next request.');
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : 'Changes could not be published.');
        } finally {
            setBusy(false);
        }
    }

    async function logout() {
        await fetch('/api/admin/logout', { method: 'POST' });
        router.refresh();
    }

    async function handleUploadFiles(files: File[], target: 'hero' | 'work' | 'cloth') {
        if (!files.length) return;
        setBusy(true);
        setError('');
        setNotice('Preparing and uploading photo…');
        try {
            let nextContent = content;
            for (const file of files) {
                const src = await uploadImage(file);
                const id = crypto.randomUUID();
                const baseName = file.name.replace(/\.[^.]+$/, '');
                if (target === 'hero') {
                    nextContent = { ...nextContent, heroImage: src, heroPosition: 'center' };
                } else if (target === 'work') {
                    const firstCategory = nextContent.workCategories[0] ?? 'Other';
                    const newPhoto: WorkPhoto = { id, src, caption: baseName, alt: baseName, category: firstCategory, featured: nextContent.workPhotos.length === 0, visible: true, position: 'center' };
                    nextContent = { ...nextContent, workPhotos: [...nextContent.workPhotos, newPhoto] };
                } else {
                    const newPhoto: ClothPhoto = { id, src, name: baseName, description: '', alt: baseName, pricePerMeter: null, visible: true, position: 'center' };
                    nextContent = { ...nextContent, clothPhotos: [...nextContent.clothPhotos, newPhoto] };
                }
            }
            setContent(nextContent);
            setDirty(true);
            setTab(target === 'work' ? 'work' : target === 'cloth' ? 'cloth' : tab);
            setNotice('Photo added to your draft. Publish to show it on the site.');
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : 'Photo upload failed.');
            setNotice('');
        } finally {
            setBusy(false);
        }
    }

    function updateWork(id: string, changes: Partial<WorkPhoto>) {
        update({ ...content, workPhotos: content.workPhotos.map((photo) => photo.id === id ? { ...photo, ...changes } : photo) });
    }

    function updateCloth(id: string, changes: Partial<ClothPhoto>) {
        update({ ...content, clothPhotos: content.clothPhotos.map((photo) => photo.id === id ? { ...photo, ...changes } : photo) });
    }

    function updateFill(id: string, changes: Partial<FillMaterial>) {
        update({ ...content, fillMaterials: content.fillMaterials.map((material) => material.id === id ? { ...material, ...changes } : material) });
    }

    async function uploadFillPhoto(id: string, file?: File) {
        if (!file) return;
        setBusy(true);
        setError('');
        setNotice('Preparing filling photo…');
        try {
            updateFill(id, { src: await uploadImage(file) });
            setNotice('Photo added to your draft. Publish to show it on the site.');
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : 'Photo upload failed.');
            setNotice('');
        } finally {
            setBusy(false);
        }
    }

    function addFillMaterial() {
        const material: FillMaterial = { id: crypto.randomUUID(), src: null, name: 'New filling', description: '', alt: '', pricePerKg: null, visible: true, position: 'center' };
        update({ ...content, fillMaterials: [...content.fillMaterials, material] });
    }

    function removeFillMaterial(material: FillMaterial) {
        if (!window.confirm(`Remove “${material.name || 'this filling'}” from the quote options? It will disappear after publishing.`)) return;
        update({ ...content, fillMaterials: content.fillMaterials.filter((item) => item.id !== material.id) });
    }

    function removeWork(photo: WorkPhoto) {
        if (!window.confirm(`Remove “${photo.caption || 'this photo'}” from your gallery? It will disappear after publishing.`)) return;
        const remaining = content.workPhotos.filter((item) => item.id !== photo.id);
        if (photo.featured && remaining.length) remaining[0] = { ...remaining[0], featured: true };
        update({ ...content, workPhotos: remaining });
    }

    function removeCloth(photo: ClothPhoto) {
        if (!window.confirm(`Remove “${photo.name || 'this cloth photo'}” from Materials? It will disappear after publishing.`)) return;
        update({ ...content, clothPhotos: content.clothPhotos.filter((item) => item.id !== photo.id) });
    }

    function addCategory(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const name = categoryName.trim();
        if (!name || content.workCategories.some((item) => item.toLowerCase() === name.toLowerCase())) return;
        update({ ...content, workCategories: [...content.workCategories, name] });
        setCategoryName('');
    }

    function removeCategory(name: string) {
        if (content.workPhotos.some((photo) => photo.category === name) && !window.confirm(`Remove “${name}” and move its photos to Other?`)) return;
        const remaining = content.workCategories.filter((item) => item !== name);
        const fallback = remaining[0] ?? 'Other';
        update({
            ...content,
            workCategories: remaining.length ? remaining : ['Other'],
            workPhotos: content.workPhotos.map((photo) => photo.category === name ? { ...photo, category: fallback } : photo),
        });
    }

    const positionSelect = (value: ImagePosition, onChange: (position: ImagePosition) => void, label: string) => (
        <label className={styles.controlLabel}>{label}
            <select className={styles.select} value={value} onChange={(event) => onChange(event.target.value as ImagePosition)}>
                {positions.map((position) => <option key={position.value} value={position.value}>{position.label}</option>)}
            </select>
        </label>
    );

    return (
        <div className={styles.dashboard}>
            <header className={styles.topbar}>
                <div>
                    <p className={styles.kicker}>BABU BEDS · OWNER</p>
                    <h1 className={styles.pageTitle}>Media desk</h1>
                </div>
                <div className={styles.topActions}>
                    <span className={`${styles.storageBadge} ${storageMode === 'blob' ? styles.connected : ''}`}>{storageMode === 'blob' ? 'Live storage connected' : 'Local draft storage'}</span>
                    <button type="button" className={styles.secondaryButton} onClick={logout}>Sign out</button>
                    <button type="button" className={styles.publishButton} onClick={publish} disabled={!dirty || busy || storageMode === 'unconfigured'}>{busy ? 'Working…' : 'Publish changes'}</button>
                </div>
            </header>

            {(notice || error) && <p className={error ? styles.errorBanner : styles.successBanner} role="status">{error || notice}</p>}
            {storageMode === 'local' && <p className={styles.localNote}>Local preview: uploads are saved in this workspace. Connect Vercel Blob before using this editor on the live site.</p>}
            {storageMode === 'unconfigured' && <p className={styles.localNote}>Live storage is not connected. Add a Vercel Blob store before uploading or publishing changes.</p>}

            <nav className={styles.tabs} aria-label="Media sections">
                <button type="button" className={tab === 'work' ? styles.activeTab : ''} onClick={() => setTab('work')}>Work gallery <span>{content.workPhotos.length}</span></button>
                <button type="button" className={tab === 'hero' ? styles.activeTab : ''} onClick={() => setTab('hero')}>Hero image</button>
                <button type="button" className={tab === 'cloth' ? styles.activeTab : ''} onClick={() => setTab('cloth')}>Cloth photos <span>{content.clothPhotos.length}</span></button>
                <button type="button" className={tab === 'fill' ? styles.activeTab : ''} onClick={() => setTab('fill')}>Cotton &amp; filling <span>{content.fillMaterials.length}</span></button>
            </nav>

            {tab === 'work' && (
                <section className={styles.panel} aria-labelledby="work-panel-title">
                    <div className={styles.panelHeading}>
                        <div><p className={styles.kicker}>PHOTO COLLECTION</p><h2 id="work-panel-title">Shape the gallery</h2><p>Choose the layout, categories, and order shown on the site.</p></div>
                        <label className={`${styles.uploadButton} ${storageMode === 'unconfigured' ? styles.disabledUpload : ''}`}>+ Add work photos<input type="file" accept="image/jpeg,image/png,image/webp" multiple disabled={storageMode === 'unconfigured'} onChange={(event) => { const files = Array.from(event.target.files ?? []); event.target.value = ''; void handleUploadFiles(files, 'work'); }} /></label>
                    </div>

                    <div className={styles.layoutChoices}>
                        {layouts.map((layout) => (
                            <button key={layout.id} type="button" className={`${styles.layoutChoice} ${content.workLayout === layout.id ? styles.layoutSelected : ''}`} onClick={() => update({ ...content, workLayout: layout.id })}>
                                <span className={`${styles.layoutGlyph} ${styles[`glyph_${layout.id}`]}`} aria-hidden="true"><i /><i /><i /></span>
                                <span><strong>{layout.title}</strong><small>{layout.detail}</small></span>
                            </button>
                        ))}
                    </div>

                    <div className={styles.categoryArea}>
                        <div className={styles.categoryHeader}><h3>Categories</h3><span>Visitors can filter the gallery by these names.</span></div>
                        <div className={styles.categoryList}>
                            {content.workCategories.map((category) => <span className={styles.categoryChip} key={category}>{category}<button type="button" onClick={() => removeCategory(category)} aria-label={`Remove ${category} category`}>×</button></span>)}
                            <form className={styles.addCategory} onSubmit={addCategory}><input aria-label="New category name" value={categoryName} onChange={(event) => setCategoryName(event.target.value)} placeholder="New category" maxLength={60} /><button type="submit" disabled={!categoryName.trim()}>Add</button></form>
                        </div>
                    </div>

                    <div className={styles.previewHeader}><div><h3>Live preview</h3><span>Changes stay in draft until you publish.</span></div><div className={styles.previewSwitch}><button type="button" className={!mobilePreview ? styles.previewActive : ''} onClick={() => setMobilePreview(false)}>Desktop</button><button type="button" className={mobilePreview ? styles.previewActive : ''} onClick={() => setMobilePreview(true)}>Mobile</button></div></div>
                    <div className={`${styles.galleryPreviewFrame} ${mobilePreview ? styles.phoneFrame : ''}`}>
                        <div className={`${styles.galleryPreview} ${styles[`preview_${content.workLayout}`]}`}>
                            {visibleWork.slice(0, 6).map((photo, index) => <div className={`${styles.previewTile} ${content.workLayout === 'mosaic' && (photo.featured || (!visibleWork.some((item) => item.featured) && index === 0)) ? styles.previewFeature : ''}`} key={photo.id}><Image src={photo.src} alt="" fill sizes="400px" style={{ objectPosition: photo.position }} /><span>{photo.caption}</span></div>)}
                            {visibleWork.length === 0 && <p className={styles.previewEmpty}>Your visible work photos will appear here.</p>}
                        </div>
                    </div>

                    <div className={styles.photoList}>
                        {content.workPhotos.map((photo, index) => (
                            <article className={styles.photoEditor} key={photo.id}>
                                <div className={styles.thumb}><Image src={photo.src} alt="" fill sizes="120px" style={{ objectPosition: photo.position }} /></div>
                                <div className={styles.photoFields}>
                                    <div className={styles.fieldsRow}><label className={styles.controlLabel}>Caption<input className={styles.input} value={photo.caption} maxLength={120} onChange={(event) => updateWork(photo.id, { caption: event.target.value })} /></label><label className={styles.controlLabel}>Category<select className={styles.select} value={photo.category} onChange={(event) => updateWork(photo.id, { category: event.target.value })}>{content.workCategories.map((category) => <option key={category}>{category}</option>)}</select></label></div>
                                    <div className={styles.fieldsRow}><label className={styles.controlLabel}>Image description<input className={styles.input} value={photo.alt} maxLength={240} onChange={(event) => updateWork(photo.id, { alt: event.target.value })} /></label>{positionSelect(photo.position, (position) => updateWork(photo.id, { position }), 'Crop position')}</div>
                                    <div className={styles.photoToggles}><label><input type="checkbox" checked={photo.visible} onChange={(event) => updateWork(photo.id, { visible: event.target.checked })} /> Show on site</label><label><input type="checkbox" checked={photo.featured} onChange={(event) => update({ ...content, workPhotos: content.workPhotos.map((item) => ({ ...item, featured: item.id === photo.id })) })} /> Feature this photo</label></div>
                                </div>
                                <div className={styles.orderActions}><button type="button" onClick={() => update({ ...content, workPhotos: moveItem(content.workPhotos, index, -1) })} disabled={index === 0} aria-label={`Move ${photo.caption} up`}>↑</button><button type="button" onClick={() => update({ ...content, workPhotos: moveItem(content.workPhotos, index, 1) })} disabled={index === content.workPhotos.length - 1} aria-label={`Move ${photo.caption} down`}>↓</button><button type="button" className={styles.deleteButton} onClick={() => removeWork(photo)} aria-label={`Remove ${photo.caption}`}>×</button></div>
                            </article>
                        ))}
                    </div>
                </section>
            )}

            {tab === 'hero' && (
                <section className={styles.panel} aria-labelledby="hero-panel-title">
                    <div className={styles.panelHeading}><div><p className={styles.kicker}>FIRST IMPRESSION</p><h2 id="hero-panel-title">Choose the hero image</h2><p>Pick a photo already in your library or upload a new one.</p></div><label className={`${styles.uploadButton} ${storageMode === 'unconfigured' ? styles.disabledUpload : ''}`}>+ Upload hero image<input type="file" accept="image/jpeg,image/png,image/webp" disabled={storageMode === 'unconfigured'} onChange={(event) => { const file = event.target.files?.[0]; event.target.value = ''; if (file) void handleUploadFiles([file], 'hero'); }} /></label></div>
                    <div className={styles.heroEditor}>
                        <div className={styles.heroPreview}><Image src={content.heroImage} alt="Current hero selection" fill sizes="(max-width: 48rem) 100vw, 55vw" style={{ objectPosition: content.heroPosition }} /></div>
                        <div className={styles.heroControls}><label className={styles.controlLabel}>Current image<select className={styles.select} value={content.heroImage} onChange={(event) => update({ ...content, heroImage: event.target.value })}>{allImages.map((photo) => <option key={`${photo.id}-${photo.src}`} value={photo.src}>{'caption' in photo ? photo.caption : photo.name}</option>)}{!allImages.some((photo) => photo.src === content.heroImage) && <option value={content.heroImage}>Current hero image</option>}</select></label>{positionSelect(content.heroPosition, (heroPosition) => update({ ...content, heroPosition }), 'Crop position')}<p className={styles.helperCopy}>The crop changes where the image is focused. The hero layout stays responsive.</p></div>
                    </div>
                </section>
            )}

            {tab === 'cloth' && (
                <section className={styles.panel} aria-labelledby="cloth-panel-title">
                    <div className={styles.panelHeading}><div><p className={styles.kicker}>MATERIAL LIBRARY</p><h2 id="cloth-panel-title">Manage cloth photos</h2><p>Add varieties, update their names, and set the order shown on the site.</p></div><label className={`${styles.uploadButton} ${storageMode === 'unconfigured' ? styles.disabledUpload : ''}`}>+ Add cloth photos<input type="file" accept="image/jpeg,image/png,image/webp" multiple disabled={storageMode === 'unconfigured'} onChange={(event) => { const files = Array.from(event.target.files ?? []); event.target.value = ''; void handleUploadFiles(files, 'cloth'); }} /></label></div>
                    <div className={styles.clothList}>
                        {content.clothPhotos.map((photo, index) => (
                            <article className={styles.clothEditor} key={photo.id}>
                                <div className={styles.clothThumb}><Image src={photo.src} alt="" fill sizes="180px" style={{ objectPosition: photo.position }} /></div>
                                <div className={styles.clothFields}><label className={styles.controlLabel}>Variety name<input className={styles.input} value={photo.name} maxLength={120} onChange={(event) => updateCloth(photo.id, { name: event.target.value })} /></label><label className={styles.controlLabel}>Short description<input className={styles.input} value={photo.description} maxLength={300} onChange={(event) => updateCloth(photo.id, { description: event.target.value })} /></label><label className={styles.controlLabel}>Price per metre<input className={styles.input} type="number" min="0" step="0.01" value={photo.pricePerMeter ?? ''} placeholder="Price on request" onChange={(event) => updateCloth(photo.id, { pricePerMeter: event.target.value === '' ? null : Number(event.target.value) })} /></label><label className={styles.controlLabel}>Image description<input className={styles.input} value={photo.alt} maxLength={240} onChange={(event) => updateCloth(photo.id, { alt: event.target.value })} /></label>{positionSelect(photo.position, (position) => updateCloth(photo.id, { position }), 'Crop position')}<label className={styles.photoToggle}><input type="checkbox" checked={photo.visible} onChange={(event) => updateCloth(photo.id, { visible: event.target.checked })} /> Show on quote page and Materials</label></div>
                                <div className={styles.orderActions}><button type="button" onClick={() => update({ ...content, clothPhotos: moveItem(content.clothPhotos, index, -1) })} disabled={index === 0} aria-label={`Move ${photo.name} up`}>↑</button><button type="button" onClick={() => update({ ...content, clothPhotos: moveItem(content.clothPhotos, index, 1) })} disabled={index === content.clothPhotos.length - 1} aria-label={`Move ${photo.name} down`}>↓</button><button type="button" className={styles.deleteButton} onClick={() => removeCloth(photo)} aria-label={`Remove ${photo.name}`}>×</button></div>
                            </article>
                        ))}
                    </div>
                </section>
            )}

            {tab === 'fill' && (
                <section className={styles.panel} aria-labelledby="fill-panel-title">
                    <div className={styles.panelHeading}>
                        <div><p className={styles.kicker}>MATTRESS FILLINGS</p><h2 id="fill-panel-title">Manage cotton &amp; filling</h2><p>Photos, descriptions, prices, and availability used on the quote page.</p></div>
                        <button type="button" className={styles.secondaryButton} onClick={addFillMaterial}>+ Add filling</button>
                    </div>
                    <div className={styles.clothList}>
                        {content.fillMaterials.map((material, index) => (
                            <article className={styles.clothEditor} key={material.id}>
                                <div className={`${styles.clothThumb} ${styles.fillThumb}`}>
                                    {material.src ? <Image src={material.src} alt="" fill sizes="180px" style={{ objectPosition: material.position }} /> : <span>Photo coming later</span>}
                                </div>
                                <div className={styles.clothFields}>
                                    <label className={styles.controlLabel}>Product title<input className={styles.input} value={material.name} maxLength={120} onChange={(event) => updateFill(material.id, { name: event.target.value })} /></label>
                                    <label className={styles.controlLabel}>Short description<input className={styles.input} value={material.description} maxLength={300} onChange={(event) => updateFill(material.id, { description: event.target.value })} /></label>
                                    <label className={styles.controlLabel}>Price per kg<input className={styles.input} type="number" min="0" step="0.01" value={material.pricePerKg ?? ''} placeholder="Price on request" onChange={(event) => updateFill(material.id, { pricePerKg: event.target.value === '' ? null : Number(event.target.value) })} /></label>
                                    <label className={styles.controlLabel}>Image description<input className={styles.input} value={material.alt} maxLength={240} onChange={(event) => updateFill(material.id, { alt: event.target.value })} /></label>
                                    {positionSelect(material.position, (position) => updateFill(material.id, { position }), 'Crop position')}
                                    <label className={styles.photoToggle}><input type="checkbox" checked={material.visible} onChange={(event) => updateFill(material.id, { visible: event.target.checked })} /> Show on quote page</label>
                                    <label className={`${styles.uploadButton} ${storageMode === 'unconfigured' ? styles.disabledUpload : ''}`}>{material.src ? 'Replace photo' : 'Add photo'}<input type="file" accept="image/jpeg,image/png,image/webp" disabled={storageMode === 'unconfigured'} onChange={(event) => { const file = event.target.files?.[0]; event.target.value = ''; void uploadFillPhoto(material.id, file); }} /></label>
                                </div>
                                <div className={styles.orderActions}>
                                    <button type="button" onClick={() => update({ ...content, fillMaterials: moveItem(content.fillMaterials, index, -1) })} disabled={index === 0} aria-label={`Move ${material.name} up`}>↑</button>
                                    <button type="button" onClick={() => update({ ...content, fillMaterials: moveItem(content.fillMaterials, index, 1) })} disabled={index === content.fillMaterials.length - 1} aria-label={`Move ${material.name} down`}>↓</button>
                                    <button type="button" className={styles.deleteButton} onClick={() => removeFillMaterial(material)} aria-label={`Remove ${material.name}`}>×</button>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            )}

            <footer className={styles.bottomBar}><span>{dirty ? 'You have unpublished changes.' : 'Your latest changes are published.'}</span><button type="button" className={styles.publishButton} onClick={publish} disabled={!dirty || busy || storageMode === 'unconfigured'}>{busy ? 'Working…' : 'Publish changes'}</button></footer>
        </div>
    );
}
