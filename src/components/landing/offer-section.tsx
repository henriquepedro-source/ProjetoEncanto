import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShieldCheck, Gift } from 'lucide-react';

type OfferSectionProps = {
    ctaLink: string;
};

const bonusItems = [
    { name: "E-book com 50 ideias criativas", value: "47,00" },
    { name: "+50 ideias bônus exclusivas", value: "27,00" },
    { name: "Checklist e tutoriais", value: "23,00" },
];

export default function OfferSection({ ctaLink }: OfferSectionProps) {
    const totalValue = bonusItems.reduce((acc, item) => acc + parseFloat(item.value.replace(',', '.')), 0);

  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto max-w-2xl px-4">
        <div className="relative rounded-xl border-2 border-primary/40 bg-secondary shadow-2xl p-8 sm:p-12 text-center text-secondary-foreground shadow-primary/20">
            <div className="absolute -top-5 left-1/2 -translate-x-1/2">
                <div className="bg-primary text-primary-foreground px-6 py-2 rounded-full text-sm font-bold tracking-wider">
                    OFERTA ESPECIAL
                </div>
            </div>

            <Gift className="w-16 h-16 mx-auto mb-4 text-primary" />

            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              E-book + Bônus Exclusivos
            </h2>

            <div className="my-8 space-y-4 text-left max-w-md mx-auto">
                {bonusItems.map((item, index) => (
                    <div key={index} className="flex justify-between items-center border-b border-secondary-foreground/20 pb-2">
                        <span className="text-secondary-foreground/80">{item.name}</span>
                        <span className="font-semibold">R$ {item.value}</span>
                    </div>
                ))}
            </div>

            <div className="mb-2 text-secondary-foreground/80">
                De <span className="line-through">R$ {totalValue.toFixed(2).replace('.', ',')}</span>
            </div>
            
            <p className="text-5xl sm:text-7xl font-bold text-primary mb-2">
              R$9,90
            </p>
            <p className="text-secondary-foreground/70 mb-8">
              Acesso vitalício em um pagamento único
            </p>

            <Button asChild size="lg" className="text-lg h-16 px-12 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg transition-transform duration-300 hover:scale-105">
                <Link href={ctaLink}>Quero Garantir Meu E-book Agora</Link>
            </Button>
            <div className="flex items-center justify-center gap-2 mt-4 text-sm text-secondary-foreground/60">
                <ShieldCheck className="w-4 h-4" />
                <span>Pagamento 100% seguro</span>
            </div>
        </div>
      </div>
    </section>
  );
}
