import { NextResponse } from 'next/server';
import { requestHasSameOrigin, requestIsAdmin } from '@/lib/admin-auth';
import { uploadSiteImage } from '@/lib/media-store';

const maxImageSize = 3_500_000;
const supportedTypes = new Set(['image/jpeg', 'image/png', 'image/webp']);

export async function POST(request: Request) {
    if (!requestHasSameOrigin(request)) return NextResponse.json({ error: 'Request origin rejected.' }, { status: 403 });
    if (!requestIsAdmin(request)) return NextResponse.json({ error: 'Sign in to upload photos.' }, { status: 401 });

    let form: FormData;
    try {
        form = await request.formData();
    } catch {
        return NextResponse.json({ error: 'The image upload could not be read.' }, { status: 400 });
    }
    const file = form.get('image');
    if (!(file instanceof File)) return NextResponse.json({ error: 'Choose an image first.' }, { status: 400 });
    if (!supportedTypes.has(file.type)) return NextResponse.json({ error: 'Use a JPEG, PNG, or WebP image.' }, { status: 415 });
    if (file.size > maxImageSize) return NextResponse.json({ error: 'This photo is still too large. Choose a smaller image.' }, { status: 413 });

    try {
        const src = await uploadSiteImage(file);
        return NextResponse.json({ src });
    } catch (error) {
        const message = error instanceof Error ? error.message : 'The image could not be uploaded.';
        return NextResponse.json({ error: message }, { status: 503 });
    }
}
