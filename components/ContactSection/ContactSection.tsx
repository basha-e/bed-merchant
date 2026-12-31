'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import styles from './ContactSection.module.css';

export default function ContactSection() {
    return (
        <section className={styles.section} id="contact">
            <div className="container">
                <header className={styles.header}>
                    <h2 className={styles.title}>Contact</h2>
                </header>

                <div className={styles.contentGrid}>
                    <div className={styles.formContainer}>
                        <h3 className={styles.formTitle}>Send a message</h3>
                        <form className={styles.form} onSubmit={(event) => { event.preventDefault(); alert('Message sent!'); }}>
                            <div className={styles.formGroup}>
                                <Label htmlFor="contact-name">Name</Label>
                                <Input id="contact-name" name="name" type="text" autoComplete="name" required />
                            </div>
                            <div className={styles.formGroup}>
                                <Label htmlFor="contact-email">Email</Label>
                                <Input id="contact-email" name="email" type="email" autoComplete="email" required />
                            </div>
                            <div className={styles.formGroup}>
                                <Label htmlFor="contact-phone">Phone (optional)</Label>
                                <Input id="contact-phone" name="phone" type="tel" autoComplete="tel" />
                            </div>
                            <div className={styles.formGroup}>
                                <Label htmlFor="contact-message">Message</Label>
                                <Textarea id="contact-message" name="message" rows={4} required />
                            </div>
                            <Button type="submit" className={styles.submitButton}>Send message</Button>
                        </form>
                    </div>

                    <aside className={styles.infoContainer}>
                        <h3 className={styles.detailsTitle}>WhatsApp</h3>
                        <a
                            href="https://wa.me/918197471925?text=Hi%2C%20I%27m%20interested%20in%20your%20bedding%20products"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.whatsappLink}
                        >
                            Message us
                        </a>
                    </aside>
                </div>
            </div>
        </section>
    );
}
