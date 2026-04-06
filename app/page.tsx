import { Navigation } from "./_components/navigation";
import { Hero } from "./_components/hero";
import { BrandMarquee } from "./_components/marquee";
import { ProductGrid } from "./_components/products";
import { Categories } from "./_components/categories";
import { Newsletter } from "./_components/newsletter";
import { Footer } from "./_components/footer";

export default function Home() {
  return (
    <main className="bg-[#FAF8F5] min-h-[100dvh]">
      <Navigation />
      <Hero />
      <BrandMarquee />
      <ProductGrid />
      <Categories />
      <Newsletter />
      <Footer />
    </main>
  );
}
