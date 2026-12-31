import { NextResponse } from 'next/server';
import { adminCookieName, adminIsConfigured, createAdminSession, requestHasSameOrigin, verifyOwnerPassword } from '@/lib/admin-auth';

export async function POST(request: Request) {
    if (!requestHasSameOrigin(request)) return NextResponse.json({ error: 'Request origin rejected.' }, { status: 403 });
    if (!adminIsConfigured()) return NextResponse.json({ error: 'Owner login is not configured in the project environment.' }, { status: 503 });

    let password: unknown;
    try {
        password = (await request.json()).password;
    } catch {
        return NextResponse.json({ error: 'Enter your owner password.' }, { status: 400 });
    }

    if (!verifyOwnerPassword(password)) return NextResponse.json({ error: 'That password did not match.' }, { status: 401 });

    const session = createAdminSession();
    const response = NextResponse.json({ ok: true });
    response.cookies.set(adminCookieName, session.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        path: '/',
        maxAge: session.maxAge,
    });
    return response;
}
