import Link from 'next/link';
import styles from './Footer.module.css';

const links = [
    { href: '/#our-work', label: 'Our work' },
    { href: '/#products', label: 'Products' },
    { href: '/quote', label: 'Get a quote' },
    { href: '/#materials', label: 'Materials' },
    { href: '/#contact', label: 'Contact' },
];

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.topRow}>
                    <Link href="/" className={styles.brand}>Babu Beds</Link>
                    <nav aria-label="Footer" className={styles.links}>
                        {links.map((link) => (
                            <Link key={link.href} href={link.href}>{link.label}</Link>
                        ))}
                    </nav>
                </div>
                <div className={styles.bottomRow}>
                    <span>© {new Date().getFullYear()} Babu Beds</span>
                </div>
            </div>
        </footer>
    );
}
