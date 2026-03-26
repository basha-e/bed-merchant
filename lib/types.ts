// Type definitions for CMS data

export interface Product {
    _id: string;
    name: string;
    description: string;
    category: string;
    price: number;
    imageUrl: string;
    features: string[];
    inStock: boolean;
}

export interface Testimonial {
    _id: string;
    name: string;
    role: string;
    content: string;
    rating: number;
    imageUrl?: string;
}

export interface Settings {
    businessHours: {
        weekdays: string;
        sunday: string;
    };
    contactInfo: {
        phone: string;
        whatsapp: string;
        email: string;
        address: string;
    };
    socialLinks: {
        facebook?: string;
        instagram?: string;
        twitter?: string;
    };
    heroContent: {
        title: string;
        subtitle: string;
    };
}
