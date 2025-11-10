import Header from '@/components/landing/header';
import HeroSection from '@/components/landing/hero-section';
import ConnectionSection from '@/components/landing/connection-section';
import BenefitsSection from '@/components/landing/benefits-section';
import ProductSection from '@/components/landing/product-section';
import TransformationSection from '@/components/landing/transformation-section';
import TestimonialsSection from '@/components/landing/testimonials-section';
import IncludedSection from '@/components/landing/included-section';
import OfferSection from '@/components/landing/offer-section';
import FaqSection from '@/components/landing/faq-section';
import FinalCtaSection from '@/components/landing/final-cta-section';
import Footer from '@/components/landing/footer';

export default function Home() {
  const ctaLink = "https://pay.kiwify.com.br/53lpb0Y";
  
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <HeroSection ctaLink={ctaLink} />
        <ConnectionSection />
        <BenefitsSection />
        <ProductSection />
        <TransformationSection />
        <TestimonialsSection />
        <IncludedSection />
        <OfferSection ctaLink={ctaLink} />
        <FaqSection />
        <FinalCtaSection ctaLink={ctaLink} />
      </main>
      <Footer />
    </div>
  );
}
