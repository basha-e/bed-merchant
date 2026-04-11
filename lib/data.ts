import { defaultProducts, defaultTestimonials } from './defaultData';
import type { Product, Testimonial } from './types';

// Return static data directly (no CMS)
export async function getProducts(): Promise<Product[]> {
    return defaultProducts;
}

export async function getTestimonials(): Promise<Testimonial[]> {
    return defaultTestimonials;
}
