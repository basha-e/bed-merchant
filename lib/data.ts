import { client, isCMSConfigured } from './sanity';
import { productsQuery, testimonialsQuery, settingsQuery } from './queries';
import type { Product, Testimonial, Settings } from './types';

// Fetch all products
export async function getProducts(): Promise<Product[]> {
    // Return empty array if CMS is not configured
    if (!isCMSConfigured()) {
        return [];
    }

    try {
        const products = await client.fetch(productsQuery);
        return products;
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
}

// Fetch all testimonials
export async function getTestimonials(): Promise<Testimonial[]> {
    // Return empty array if CMS is not configured
    if (!isCMSConfigured()) {
        return [];
    }

    try {
        const testimonials = await client.fetch(testimonialsQuery);
        return testimonials;
    } catch (error) {
        console.error('Error fetching testimonials:', error);
        return [];
    }
}

// Fetch site settings
export async function getSettings(): Promise<Settings | null> {
    // Return null if CMS is not configured
    if (!isCMSConfigured()) {
        return null;
    }

    try {
        const settings = await client.fetch(settingsQuery);
        return settings;
    } catch (error) {
        console.error('Error fetching settings:', error);
        return null;
    }
}
