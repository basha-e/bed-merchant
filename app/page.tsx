import Hero from "@/components/Hero/Hero";
import ProductCatalog from "@/components/ProductCatalog/ProductCatalog";
import CraftsmanshipSection from "@/components/CraftsmanshipSection/CraftsmanshipSection";
import AboutSection from "@/components/AboutSection/AboutSection";
import CustomizationSection from "@/components/CustomizationSection/CustomizationSection";
import ContactSection from "@/components/ContactSection/ContactSection";
import { getProducts, getTestimonials } from "@/lib/data";
import { defaultProducts, defaultTestimonials } from "@/lib/defaultData";

export default async function Home() {
  // Fetch data from CMS, fallback to default data if CMS is not configured
  let products = await getProducts();
  let testimonials = await getTestimonials();

  // Use default data if CMS returns empty
  if (products.length === 0) {
    products = defaultProducts;
  }

  if (testimonials.length === 0) {
    testimonials = defaultTestimonials;
  }

  return (
    <main>
      <Hero />
      <ProductCatalog products={products} />
      <CraftsmanshipSection />
      <AboutSection />
      <CustomizationSection />
      <ContactSection />
    </main>
  );
}

