'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import styles from './AdminManager.module.css';

interface AdminLoginProps {
    configured: boolean;
    storageMode: 'blob' | 'local' | 'unconfigured';
}

export default function AdminLogin({ configured, storageMode }: AdminLoginProps) {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    const router = useRouter();

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setBusy(true);
        setError('');
        try {
            const response = await fetch('/api/admin/login', {
                method: 'POST',
                headers: { 'content-type': 'application/json' },
                body: JSON.stringify({ password }),
            });
            const result = await response.json();
            if (!response.ok) throw new Error(result.error ?? 'Sign-in failed.');
            router.refresh();
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : 'Sign-in failed.');
        } finally {
            setBusy(false);
        }
    }

    return (
        <section className={styles.loginCard}>
            <p className={styles.loginEyebrow}>BABU BEDS · PRIVATE</p>
            <h1 className={styles.loginTitle}>Your media desk</h1>
            <p className={styles.loginCopy}>Sign in to update the photos and layout shown on the site.</p>
            {!configured && (
                <p className={styles.setupNotice} role="status">
                    Owner access needs <code>BABU_ADMIN_PASSWORD</code> and <code>BABU_ADMIN_SESSION_SECRET</code> in the project environment.
                </p>
            )}
            {storageMode === 'unconfigured' && (
                <p className={styles.setupNotice} role="status">Live photo storage is not connected yet. Add a Vercel Blob store to publish media from this page.</p>
            )}
            <form className={styles.loginForm} onSubmit={handleSubmit}>
                <label className={styles.label} htmlFor="owner-password">Owner password</label>
                <input id="owner-password" className={styles.input} type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
                {error && <p className={styles.error} role="alert">{error}</p>}
                <button className={styles.primaryButton} type="submit" disabled={busy || !configured}>{busy ? 'Signing in…' : 'Open media desk'}</button>
            </form>
            <p className={styles.loginFootnote}>Only the signed-in owner can make changes.</p>
        </section>
    );
}
