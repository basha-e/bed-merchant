import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

export const adminCookieName = 'babu_beds_owner';
const sessionDurationSeconds = 60 * 60 * 24 * 14;

function getSecret() {
    return process.env.BABU_ADMIN_SESSION_SECRET;
}

function signature(payload: string) {
    const secret = getSecret();
    if (!secret) throw new Error('Owner login is not configured.');
    return createHmac('sha256', secret).update(payload).digest('base64url');
}

export function adminIsConfigured() {
    return Boolean(process.env.BABU_ADMIN_PASSWORD && getSecret() && getSecret()!.length >= 32);
}

export function verifyOwnerPassword(input: unknown) {
    const expected = process.env.BABU_ADMIN_PASSWORD;
    if (!expected || typeof input !== 'string') return false;
    const inputHash = createHmac('sha256', 'babu-password-check').update(input).digest();
    const expectedHash = createHmac('sha256', 'babu-password-check').update(expected).digest();
    return timingSafeEqual(inputHash, expectedHash);
}

export function createAdminSession() {
    const expiresAt = Math.floor(Date.now() / 1000) + sessionDurationSeconds;
    const payload = `${expiresAt}.${randomBytes(12).toString('base64url')}`;
    return { token: `${payload}.${signature(payload)}`, maxAge: sessionDurationSeconds };
}

export function isValidAdminSession(token: string | undefined | null) {
    if (!token || !getSecret()) return false;
    const [expiresAt, nonce, suppliedSignature, ...extra] = token.split('.');
    if (!expiresAt || !nonce || !suppliedSignature || extra.length) return false;
    if (!/^\d+$/.test(expiresAt) || Number(expiresAt) <= Math.floor(Date.now() / 1000)) return false;

    try {
        const expectedSignature = signature(`${expiresAt}.${nonce}`);
        const actual = Buffer.from(suppliedSignature);
        const expected = Buffer.from(expectedSignature);
        return actual.length === expected.length && timingSafeEqual(actual, expected);
    } catch {
        return false;
    }
}

export function requestHasSameOrigin(request: Request) {
    const origin = request.headers.get('origin');
    const host = request.headers.get('host');
    if (!origin || !host) return false;
    try {
        return new URL(origin).host === host;
    } catch {
        return false;
    }
}

export function requestIsAdmin(request: Request) {
    const cookies = request.headers.get('cookie') ?? '';
    const cookieValue = cookies.split(';').map((cookie) => cookie.trim()).find((cookie) => cookie.startsWith(`${adminCookieName}=`))?.slice(adminCookieName.length + 1);
    return isValidAdminSession(cookieValue ? decodeURIComponent(cookieValue) : undefined);
}
