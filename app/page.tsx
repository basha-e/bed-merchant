import Hero from "@/components/Hero/Hero";
import ProductCatalog from "@/components/ProductCatalog/ProductCatalog";
import WorkJournal from "@/components/WorkJournal/WorkJournal";
import CraftsmanshipSection from "@/components/CraftsmanshipSection/CraftsmanshipSection";
import ContactSection from "@/components/ContactSection/ContactSection";
import { defaultProducts } from "@/lib/defaultData";
import { readSiteMedia } from "@/lib/media-store";

export const dynamic = "force-dynamic";

export default async function Home() {
  const media = await readSiteMedia();
  return (
    <main>
      <Hero image={media.heroImage} position={media.heroPosition} />
      <WorkJournal photos={media.workPhotos} layout={media.workLayout} categories={media.workCategories} />
      <ProductCatalog products={defaultProducts} />
      <CraftsmanshipSection cloths={media.clothPhotos} />
      <ContactSection />
    </main>
  );
}
