import Hero from "@/components/Hero/Hero";
import ProductCatalog from "@/components/ProductCatalog/ProductCatalog";
import CraftsmanshipSection from "@/components/CraftsmanshipSection/CraftsmanshipSection";
import AboutSection from "@/components/AboutSection/AboutSection";
import CustomizationSection from "@/components/CustomizationSection/CustomizationSection";
import ContactSection from "@/components/ContactSection/ContactSection";
import { defaultProducts, defaultTestimonials } from "@/lib/defaultData";

export default function Home() {
  return (
    <main>
      <Hero />
      <ProductCatalog products={defaultProducts} />
      <CraftsmanshipSection />
      <AboutSection />
      <CustomizationSection />
      <ContactSection />
    </main>
  );
}
