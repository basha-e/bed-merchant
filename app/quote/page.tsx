import type { Metadata } from 'next';
import QuoteBuilder from '@/components/QuoteBuilder/QuoteBuilder';
import { readSiteMedia } from '@/lib/media-store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
    title: 'Get a Quote | Babu Beds',
    description: 'Choose a mattress size, fabric, and filling to request a quote from Babu Beds.',
};

export default async function QuotePage() {
    const media = await readSiteMedia();
    return <QuoteBuilder cloths={media.clothPhotos} fillings={media.fillMaterials} />;
}
