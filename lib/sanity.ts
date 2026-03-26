import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

// Use dummy values if environment variables are not set
// This allows the app to run with default data before CMS is configured
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'dummy-project-id';
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

export const client = createClient({
    projectId,
    dataset,
    apiVersion: '2024-01-01',
    useCdn: true, // Set to false if you need fresh data
});

const builder = imageUrlBuilder(client);

export function urlFor(source: any) {
    return builder.image(source);
}

// Helper to check if CMS is configured
export const isCMSConfigured = () => {
    return process.env.NEXT_PUBLIC_SANITY_PROJECT_ID &&
        process.env.NEXT_PUBLIC_SANITY_PROJECT_ID !== 'dummy-project-id';
};
