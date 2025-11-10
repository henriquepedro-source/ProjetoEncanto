import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle, Zap, Smartphone } from 'lucide-react';

type HeroSectionProps = {
    ctaLink: string;
};

export default function HeroSection({ ctaLink }: HeroSectionProps) {
    const image = PlaceHolderImages.find(img => img.id === "hero_mockup");
    
    return (
        <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-50 to-background">
            <div className="container mx-auto max-w-6xl px-4 pt-20 pb-16 sm:pt-28 sm:pb-24 text-center">
                <div className="animate-in fade-in slide-in-from-bottom-5 duration-700">
                    <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-secondary">
                        Transforme o Natal da sua casa com criatividade e significado <span role="img" aria-label="christmas tree">🎄</span>
                    </h1>
                    <p className="mt-6 max-w-3xl mx-auto text-lg sm:text-xl text-foreground/80">
                        50 ideias encantadoras pra decorar com o que você já tem — e leve +50 ideias bônus de presente! <span role="img" aria-label="sparkles">✨</span>
                    </p>
                    <div className="mt-10">
                        <Button asChild size="lg" className="text-lg h-14 px-10 shadow-lg">
                            <Link href={ctaLink}>Quero Transformar Minha Casa Neste Natal</Link>
                        </Button>
                    </div>
                    <div className="mt-8 flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-sm text-foreground/70">
                        <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <span>Compra 100% segura</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Zap className="w-4 h-4 text-green-600" />
                            <span>Acesso imediato</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Smartphone className="w-4 h-4 text-green-600" />
                            <span>Leitura em qualquer dispositivo</span>
                        </div>
                    </div>
                </div>

                <div className="mt-12 animate-in fade-in zoom-in-95 duration-700 delay-300">
                    {image && (
                         <Image
                            src={image.imageUrl}
                            alt={image.description}
                            width={800}
                            height={600}
                            className="mx-auto rounded-t-lg"
                            data-ai-hint={image.imageHint}
                            priority
                        />
                    )}
                </div>
            </div>
        </section>
    );
}
