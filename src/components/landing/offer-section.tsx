import Link from 'next/link';
import { Button } from '@/components/ui/button';

type OfferSectionProps = {
    ctaLink: string;
};

export default function OfferSection({ ctaLink }: OfferSectionProps) {
  return (
    <section className="py-20 sm:py-28 bg-secondary text-secondary-foreground">
      <div className="container mx-auto max-w-4xl px-4 text-center">
        <h2 className="text-4xl sm:text-6xl font-bold tracking-tight">
          <span className="text-accent/80 line-through">De R$97</span> por apenas <span className="text-accent">R$9,90!</span>
        </h2>
        <p className="mt-4 text-lg sm:text-xl text-secondary-foreground/80 max-w-xl mx-auto">
          Acesso imediato, ideias bônus inclusas e atualizações gratuitas.
        </p>
        <div className="mt-10">
          <Button asChild size="lg" className="text-lg h-16 px-12 bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg transition-transform duration-300 hover:scale-105">
            <Link href={ctaLink}>Quero Transformar Minha Casa Neste Natal</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
