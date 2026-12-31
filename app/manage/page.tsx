import { cookies } from 'next/headers';
import AdminManager from '@/components/AdminManager/AdminManager';
import AdminLogin from '@/components/AdminManager/AdminLogin';
import { adminCookieName, adminIsConfigured, isValidAdminSession } from '@/lib/admin-auth';
import { getMediaStorageMode, readSiteMedia } from '@/lib/media-store';
import styles from './page.module.css';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function ManagePage() {
    const cookieStore = await cookies();
    const signedIn = isValidAdminSession(cookieStore.get(adminCookieName)?.value);
    const storageMode = getMediaStorageMode();

    return (
        <main className={styles.page}>
            <div className={styles.shell}>
                {signedIn ? (
                    <AdminManager initialContent={await readSiteMedia()} storageMode={storageMode} />
                ) : (
                    <AdminLogin configured={adminIsConfigured()} storageMode={storageMode} />
                )}
            </div>
        </main>
    );
}
