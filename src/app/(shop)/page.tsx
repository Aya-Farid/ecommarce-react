import { BenefitsStrip } from "@/components/home/benefits-strip";
import { HeroBanner } from "@/components/home/hero-banner";
import { NewsletterAppPromotion } from "@/components/home/newsletter-app-promotion";
import { PromotionalBanners } from "@/components/home/promotional-banners";
import { HomeSectionHeading } from "@/components/home/section-heading";
import { CategoryGrid } from "@/components/catalog/category-grid";
import { ProductGrid } from "@/components/catalog/product-grid";
import { getCategories } from "@/features/catalog/services/categories";
import { getProducts } from "@/features/catalog/services/products";

export default async function Home() {
  const [productsResponse, categoriesResponse] = await Promise.all([
    getProducts(),
    getCategories({ limit: 10 }),
  ]);

  return (
    <main className="w-full bg-white">
      <HeroBanner />

      <div className="freshcart-container">
        <div className="py-1">
          <BenefitsStrip />
        </div>

        <section className="pt-16 sm:pt-[64px]" id="categories">
          <HomeSectionHeading first="Shop By" accent="Category" href="/categories" linkLabel="View All Categories" className="mb-10" />
          <CategoryGrid categories={categoriesResponse.data} />
        </section>

        <div className="pt-16 sm:pt-[76px]">
          <PromotionalBanners />
        </div>

        <section className="pt-20 sm:pt-[100px]" id="featured-products">
          <HomeSectionHeading first="Featured" accent="Products" />
          <ProductGrid products={productsResponse.data} />
        </section>

        <div className="pb-16 pt-20 sm:pb-[100px] sm:pt-[100px]">
          <NewsletterAppPromotion />
        </div>
      </div>
    </main>
  );
}
