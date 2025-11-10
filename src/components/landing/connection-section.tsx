import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ConnectionSection() {
    const image = PlaceHolderImages.find(img => img.id === "connection_image");

    return (
        <section className="py-16 sm:py-24 bg-white/50">
            <div className="container mx-auto max-w-6xl px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="lg:pr-8">
                        <p className="text-2xl md:text-3xl font-headline leading-snug text-secondary/90">
                            “Você não precisa gastar muito pra viver um Natal bonito. O que realmente encanta é o clima, a luz e o carinho em cada detalhe.”
                        </p>
                    </div>
                    <div className="animate-in fade-in zoom-in-95 duration-500">
                        {image && (
                            <Image
                                src={image.imageUrl}
                                alt={image.description}
                                width={600}
                                height={400}
                                className="rounded-lg shadow-xl object-cover aspect-[3/2]"
                                data-ai-hint={image.imageHint}
                            />
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
