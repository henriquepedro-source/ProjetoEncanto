import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/shared/icons';

type FinalCtaSectionProps = {
    ctaLink: string;
};

export default function FinalCtaSection({ ctaLink }: FinalCtaSectionProps) {
  return (
    <section className="py-20 sm:py-32 bg-background relative overflow-hidden">
        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-64 text-accent/20">
            <Icons.Garland />
        </div>
      <div className="container mx-auto max-w-3xl px-4 text-center">
        <h2 className="text-3xl sm:text-5xl font-bold tracking-tight mb-4">
          O Natal perfeito começa com o que você já tem ✨
        </h2>
        <p className="text-lg sm:text-xl text-foreground/80 mb-8 max-w-2xl mx-auto">
          Transforme o simples em especial com ideias que encantam e descubra o poder de um lar cheio de luz, amor e significado.
        </p>
        <Button asChild size="lg" className="text-lg h-14 px-10">
          <Link href={ctaLink}>Quero Começar Agora</Link>
        </Button>
      </div>
    </section>
  );
}
