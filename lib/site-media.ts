export type GalleryLayout = 'mosaic' | 'grid' | 'strip';
export type ImagePosition = 'center' | 'top' | 'bottom' | 'left' | 'right';

export interface WorkPhoto {
    id: string;
    src: string;
    caption: string;
    alt: string;
    category: string;
    featured: boolean;
    visible: boolean;
    position: ImagePosition;
}

export interface ClothPhoto {
    id: string;
    src: string;
    name: string;
    description: string;
    alt: string;
    pricePerMeter: number | null;
    visible: boolean;
    position: ImagePosition;
}

export interface FillMaterial {
    id: string;
    src: string | null;
    name: string;
    description: string;
    alt: string;
    pricePerKg: number | null;
    visible: boolean;
    position: ImagePosition;
}

export interface SiteMediaContent {
    heroImage: string;
    heroPosition: ImagePosition;
    workLayout: GalleryLayout;
    workCategories: string[];
    workPhotos: WorkPhoto[];
    clothPhotos: ClothPhoto[];
    fillMaterials: FillMaterial[];
}

export const defaultSiteMedia: SiteMediaContent = {
    heroImage: '/images/shop-blue-grid.jpg',
    heroPosition: 'center',
    workLayout: 'mosaic',
    workCategories: ['Grid patterns', 'Floral patterns', 'Quilted finishes'],
    workPhotos: [
        { id: 'work-1', src: '/images/shop-blue-grid.jpg', caption: 'Blue grid pattern', alt: 'Blue and rust checked bedding on a bed', category: 'Grid patterns', featured: true, visible: true, position: 'center' },
        { id: 'work-2', src: '/images/shop-dark-floral.jpg', caption: 'Dark floral pattern', alt: 'Dark floral patterned bedding on a bed', category: 'Floral patterns', featured: false, visible: true, position: 'center' },
        { id: 'work-3', src: '/images/shop-rust-check.jpg', caption: 'Rust and charcoal checks', alt: 'Rust, cream, and charcoal checked bedding', category: 'Grid patterns', featured: false, visible: true, position: 'center' },
        { id: 'work-4', src: '/images/shop-blue-floral.jpg', caption: 'Blue floral pattern', alt: 'Blue floral patterned bedding in a bedroom', category: 'Floral patterns', featured: false, visible: true, position: 'center' },
        { id: 'work-5', src: '/images/shop-red-texture.jpg', caption: 'Red textured finish', alt: 'Red textured mattress on a plain background', category: 'Quilted finishes', featured: false, visible: true, position: 'center' },
        { id: 'work-6', src: '/images/shop-blue-quilt.jpg', caption: 'Blue quilted finish', alt: 'Blue quilted mattress displayed at the shop', category: 'Quilted finishes', featured: false, visible: true, position: 'center' },
    ],
    clothPhotos: [
        { id: 'cloth-1', src: '/images/cotton-white.png', name: 'Premium White Cotton', description: '', alt: 'White cotton material', pricePerMeter: null, visible: true, position: 'center' },
        { id: 'cloth-2', src: '/images/cotton-organic.png', name: 'Organic Cotton', description: '', alt: 'Organic cotton material', pricePerMeter: null, visible: true, position: 'center' },
        { id: 'cloth-3', src: '/images/cotton-luxury.png', name: 'Luxury Cotton Blend', description: '', alt: 'Luxury cotton blend material', pricePerMeter: null, visible: true, position: 'center' },
    ],
    fillMaterials: [
        { id: 'silk-cotton', src: null, name: 'Silk Cotton', description: 'Cloud-light, naturally cooling organic fiber. Soft, breathable, and stays fluffy for years without clumping.', alt: '', pricePerKg: 550, visible: true, position: 'center' },
        { id: 'regular-white-cotton-100', src: null, name: 'Regular White Cotton', description: '100% natural, breathable raw cotton. Gives classic medium-firm back support and absorbs body heat.', alt: '', pricePerKg: 100, visible: true, position: 'center' },
        { id: 'regular-white-cotton-150', src: null, name: 'Regular White Cotton', description: '100% natural, breathable raw cotton. Gives classic medium-firm back support and absorbs body heat.', alt: '', pricePerKg: 150, visible: true, position: 'center' },
        { id: 'polyester-fiber', src: null, name: 'Polyester Fiber', description: 'Plush, bouncy, and lightweight synthetic fill. Dust-free, washable, and holds its soft shape.', alt: '', pricePerKg: 300, visible: true, position: 'center' },
    ],
};
