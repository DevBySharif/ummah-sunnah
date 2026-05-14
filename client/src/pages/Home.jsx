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

  return (
    <main>
      <SEOMeta
        title="Ummah Sunnah | Islamic Marketplace"
        description="Explore premium Islamic lifestyle products, devotional gifts, and spiritual essentials from Ummah Sunnah."
      />
      <HeroSection />
      <WhyUs />
      <CategoryGrid />
      <section className="px-6 py-16 sm:px-12">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-8 text-3xl font-display font-semibold text-primary">Discover our best sellers</h2>
          {loading ? <p>Loading products...</p> : <FeaturedProducts products={products.slice(0, 6)} onAddToCart={addItem} />}
        </div>
      </section>
      <Testimonials />
      <NewsletterBanner />
    </main>
  );
}
