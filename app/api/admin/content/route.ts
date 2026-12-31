import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { requestHasSameOrigin, requestIsAdmin } from '@/lib/admin-auth';
import { saveSiteMedia } from '@/lib/media-store';
import type { SiteMediaContent } from '@/lib/site-media';

function isImageSource(value: unknown): value is string {
    if (typeof value !== 'string' || value.length > 2048) return false;
    if (value.startsWith('/images/') || value.startsWith('/uploads/')) return true;
    try {
        const url = new URL(value);
        return url.protocol === 'https:' && url.hostname.endsWith('.public.blob.vercel-storage.com');
    } catch {
        return false;
    }
}

function validText(value: unknown, maxLength: number): value is string {
    return typeof value === 'string' && value.length <= maxLength;
}

function normalizeContent(value: unknown): SiteMediaContent | null {
    if (!value || typeof value !== 'object') return null;
    const source = value as Record<string, unknown>;
    const workCategories = source.workCategories;
    const workPhotos = source.workPhotos;
    const clothPhotos = source.clothPhotos;
    const fillMaterials = source.fillMaterials;
    if (!isImageSource(source.heroImage)) return null;
    if (!['center', 'top', 'bottom', 'left', 'right'].includes(String(source.heroPosition))) return null;
    if (!['mosaic', 'grid', 'strip'].includes(String(source.workLayout))) return null;
    if (!Array.isArray(workCategories) || workCategories.length > 20 || !workCategories.every((item) => validText(item, 60))) return null;
    if (!Array.isArray(workPhotos) || workPhotos.length > 100) return null;
    if (!Array.isArray(clothPhotos) || clothPhotos.length > 100) return null;
    if (!Array.isArray(fillMaterials) || fillMaterials.length > 50) return null;

    const validPositions = ['center', 'top', 'bottom', 'left', 'right'];
    for (const item of workPhotos) {
        if (!item || typeof item !== 'object') return null;
        const photo = item as Record<string, unknown>;
        if (!validText(photo.id, 80) || !isImageSource(photo.src) || !validText(photo.caption, 120) || !validText(photo.alt, 240)) return null;
        if (!validText(photo.category, 60) || typeof photo.visible !== 'boolean' || typeof photo.featured !== 'boolean') return null;
        if (!validPositions.includes(String(photo.position))) return null;
    }
    for (const item of clothPhotos) {
        if (!item || typeof item !== 'object') return null;
        const photo = item as Record<string, unknown>;
        if (!validText(photo.id, 80) || !isImageSource(photo.src) || !validText(photo.name, 120) || !validText(photo.description, 300) || !validText(photo.alt, 240)) return null;
        if (photo.pricePerMeter !== null && (typeof photo.pricePerMeter !== 'number' || !Number.isFinite(photo.pricePerMeter) || photo.pricePerMeter < 0 || photo.pricePerMeter > 1_000_000)) return null;
        if (typeof photo.visible !== 'boolean' || !validPositions.includes(String(photo.position))) return null;
    }
    for (const item of fillMaterials) {
        if (!item || typeof item !== 'object') return null;
        const material = item as Record<string, unknown>;
        if (!validText(material.id, 80) || (material.src !== null && !isImageSource(material.src))) return null;
        if (!validText(material.name, 120) || !validText(material.description, 300) || !validText(material.alt, 240)) return null;
        if (material.pricePerKg !== null && (typeof material.pricePerKg !== 'number' || !Number.isFinite(material.pricePerKg) || material.pricePerKg < 0 || material.pricePerKg > 1_000_000)) return null;
        if (typeof material.visible !== 'boolean' || !validPositions.includes(String(material.position))) return null;
    }

    return source as unknown as SiteMediaContent;
}

export async function PUT(request: Request) {
    if (!requestHasSameOrigin(request)) return NextResponse.json({ error: 'Request origin rejected.' }, { status: 403 });
    if (!requestIsAdmin(request)) return NextResponse.json({ error: 'Sign in to publish changes.' }, { status: 401 });

    let content: SiteMediaContent | null;
    try {
        content = normalizeContent(await request.json());
    } catch {
        return NextResponse.json({ error: 'The content could not be read.' }, { status: 400 });
    }
    if (!content) return NextResponse.json({ error: 'Check the image, category, and caption fields.' }, { status: 400 });

    try {
        await saveSiteMedia(content);
        revalidatePath('/');
        revalidatePath('/quote');
        return NextResponse.json({ ok: true });
    } catch (error) {
        const message = error instanceof Error ? error.message : 'The changes could not be published.';
        return NextResponse.json({ error: message }, { status: 503 });
    }
}
