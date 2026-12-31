import 'server-only';

import { del, get, put } from '@vercel/blob';
import { mkdir, readFile, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { defaultSiteMedia, type SiteMediaContent } from '@/lib/site-media';

const manifestPath = 'babu-beds/site-media.json';
const localManifestPath = path.join(process.cwd(), 'data', 'site-media.json');
const localUploadsPath = path.join(process.cwd(), 'public', 'uploads');

function hydrateSiteMedia(value: unknown): SiteMediaContent {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return defaultSiteMedia;
    const saved = value as Partial<SiteMediaContent>;
    return {
        ...defaultSiteMedia,
        ...saved,
        clothPhotos: (Array.isArray(saved.clothPhotos) ? saved.clothPhotos : defaultSiteMedia.clothPhotos).map((photo) => ({
            ...photo,
            description: typeof photo.description === 'string' ? photo.description : '',
            pricePerMeter: typeof photo.pricePerMeter === 'number' && Number.isFinite(photo.pricePerMeter) ? photo.pricePerMeter : null,
        })),
        fillMaterials: (Array.isArray(saved.fillMaterials) ? saved.fillMaterials : defaultSiteMedia.fillMaterials).map((material) => ({
            ...material,
            src: typeof material.src === 'string' ? material.src : null,
            description: typeof material.description === 'string' ? material.description : '',
            alt: typeof material.alt === 'string' ? material.alt : '',
            pricePerKg: typeof material.pricePerKg === 'number' && Number.isFinite(material.pricePerKg) ? material.pricePerKg : null,
            visible: typeof material.visible === 'boolean' ? material.visible : true,
            position: material.position ?? 'center',
        })),
    } as SiteMediaContent;
}

function blobStoreIsConfigured() {
    return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

export function getMediaStorageMode(): 'blob' | 'local' | 'unconfigured' {
    if (blobStoreIsConfigured()) return 'blob';
    if (process.env.NODE_ENV !== 'production') return 'local';
    return 'unconfigured';
}

export async function readSiteMedia(): Promise<SiteMediaContent> {
    if (getMediaStorageMode() === 'unconfigured') return defaultSiteMedia;

    try {
        if (getMediaStorageMode() === 'blob') {
            const saved = await get(manifestPath, { access: 'public' });
            if (!saved) return defaultSiteMedia;
            return hydrateSiteMedia(JSON.parse(await new Response(saved.stream).text()));
        }

        const saved = await readFile(localManifestPath, 'utf8');
        return hydrateSiteMedia(JSON.parse(saved));
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'ENOENT') return defaultSiteMedia;
        throw error;
    }
}

function collectImageSources(content: SiteMediaContent) {
    return new Set([
        content.heroImage,
        ...content.workPhotos.map((photo) => photo.src),
        ...content.clothPhotos.map((photo) => photo.src),
        ...content.fillMaterials.map((material) => material.src).filter((source): source is string => Boolean(source)),
    ]);
}

function isBlobImage(source: string) {
    try {
        return new URL(source).hostname.endsWith('.public.blob.vercel-storage.com');
    } catch {
        return false;
    }
}

function localUploadPath(source: string) {
    if (!source.startsWith('/uploads/')) return null;
    const name = path.basename(source);
    if (!name || name !== source.slice('/uploads/'.length)) return null;
    return path.join(localUploadsPath, name);
}

async function removeUnreferencedImages(previous: SiteMediaContent, next: SiteMediaContent) {
    const retained = collectImageSources(next);
    const removed = [...collectImageSources(previous)].filter((source) => !retained.has(source));

    await Promise.allSettled(removed.map(async (source) => {
        if (getMediaStorageMode() === 'blob' && isBlobImage(source)) {
            await del(source);
        } else if (getMediaStorageMode() === 'local') {
            const filePath = localUploadPath(source);
            if (filePath) await unlink(filePath);
        }
    }));
}

export async function saveSiteMedia(content: SiteMediaContent) {
    const previous = await readSiteMedia();
    const json = JSON.stringify(content);

    if (getMediaStorageMode() === 'blob') {
        await put(manifestPath, json, {
            access: 'public',
            allowOverwrite: true,
            contentType: 'application/json',
            cacheControlMaxAge: 60,
        });
    } else if (getMediaStorageMode() === 'local') {
        await mkdir(path.dirname(localManifestPath), { recursive: true });
        await writeFile(localManifestPath, json, 'utf8');
    } else {
        throw new Error('Live media storage is not connected. Add a Vercel Blob store to this project.');
    }

    await removeUnreferencedImages(previous, content);
}

export async function uploadSiteImage(file: File) {
    const fileId = crypto.randomUUID();
    const extension = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg';
    const pathname = `babu-beds/media/${fileId}.${extension}`;
    const bytes = Buffer.from(await file.arrayBuffer());

    if (getMediaStorageMode() === 'blob') {
        const uploaded = await put(pathname, bytes, {
            access: 'public',
            contentType: file.type,
            cacheControlMaxAge: 31536000,
        });
        return uploaded.url;
    }

    if (getMediaStorageMode() === 'unconfigured') throw new Error('Live media storage is not connected.');
    await mkdir(localUploadsPath, { recursive: true });
    await writeFile(path.join(localUploadsPath, `${fileId}.${extension}`), bytes);
    return `/uploads/${fileId}.${extension}`;
}
