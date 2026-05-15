import HeroSection from '../components/home/HeroSection';
import FeaturedProducts from '../components/home/FeaturedProducts';
import CategoryGrid from '../components/home/CategoryGrid';
import WhyUs from '../components/home/WhyUs';
import Testimonials from '../components/home/Testimonials';
import NewsletterBanner from '../components/home/NewsletterBanner';
import useProducts from '../hooks/useProducts';
import { useCartStore } from '../store/cartStore';
import SEOMeta from '../components/common/SEOMeta';

export default function Home() {
  const { products, loading } = useProducts();
  const addItem = useCartStore((state) => state.addItem);

  const featuredProducts = products.slice(0, 6);

  return (
    <main className="bg-luxury-dark">
      <SEOMeta
        title="Ummah Sunnah | Luxury Islamic Attars & Lifestyle"
        description="Discover premium Islamic attars, fragrances, and luxury lifestyle products at Ummah Sunnah. Experience Islamic luxury with authentic, curated collections."
      />
      <HeroSection />
      <WhyUs />
      <CategoryGrid />
      {loading ? (
        <section className="px-6 py-20 sm:px-12 bg-luxury-dark border-t border-luxury-gold/10">
          <div className="mx-auto max-w-7xl text-center">
            <p className="text-luxury-cream/60">Loading premium attars...</p>
          </div>
        </section>
      ) : (
        <FeaturedProducts products={featuredProducts} onAddToCart={addItem} />
      )}
      <Testimonials />
      <section className="px-6 py-16 sm:px-12 bg-luxury-dark border-t border-luxury-gold/10">
        <NewsletterBanner />
      </section>
    </main>
  );
}