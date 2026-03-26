import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    {/* Brand Section */}
                    <div className={styles.brandSection}>
                        <h3 className={styles.brandName}>Babu Beds</h3>
                        <p className={styles.brandTagline}>
                            Crafting premium cotton bedding with timeless elegance and unmatched comfort.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className={styles.linkSection}>
                        <h4 className={styles.sectionTitle}>Explore</h4>
                        <ul className={styles.linkList}>
                            <li><Link href="#products">Products</Link></li>
                            <li><Link href="#customize">Customize</Link></li>
                            <li><Link href="#about">About Us</Link></li>
                            <li><Link href="#contact">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Products */}
                    <div className={styles.linkSection}>
                        <h4 className={styles.sectionTitle}>Products</h4>
                        <ul className={styles.linkList}>
                            <li><Link href="#cotton-mattresses">Cotton Mattresses</Link></li>
                            <li><Link href="#pillows">Pillows</Link></li>
                            <li><Link href="#modern-mattresses">Modern Mattresses</Link></li>
                            <li><Link href="#sofa-cushions">Sofa Cushions</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className={styles.contactSection}>
                        <h4 className={styles.sectionTitle}>Visit Us</h4>
                        <div className={styles.contactInfo}>
                            <p className={styles.contactItem}>
                                <strong>Babu Bedding House</strong>
                            </p>
                            <p className={styles.contactItem}>
                                📍 Location details coming soon
                            </p>
                            <p className={styles.contactItem}>
                                📞 Contact: +91 XXXXX XXXXX
                            </p>
                            <p className={styles.contactItem}>
                                ⏰ Mon-Sat: 9:00 AM - 7:00 PM
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className={styles.bottomBar}>
                    <p className={styles.copyright}>
                        © {new Date().getFullYear()} Babu Beds. All rights reserved.
                    </p>
                    <div className={styles.socialLinks}>
                        <a href="#" className={styles.socialLink} aria-label="Facebook">
                            <span>Facebook</span>
                        </a>
                        <a href="#" className={styles.socialLink} aria-label="Instagram">
                            <span>Instagram</span>
                        </a>
                        <a href="#" className={styles.socialLink} aria-label="WhatsApp">
                            <span>WhatsApp</span>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
