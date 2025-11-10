import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from '@/lib/placeholder-images';

const transformations = [
  {
    id: "transform_sala",
    title: "Na sala",
    description: "Ambiente iluminado e acolhedor.",
  },
  {
    id: "transform_mesa",
    title: "Na mesa",
    description: "Detalhes que unem beleza e significado.",
  },
  {
    id: "transform_familia",
    title: "Na família",
    description: "Momentos de conexão e afeto.",
  },
  {
    id: "transform_lar",
    title: "No lar",
    description: "Um clima leve e cheio de boas energias.",
  },
];

export default function TransformationSection() {
    const images = PlaceHolderImages;

  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Como o Encantos de Natal transforma sua casa
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {transformations.map((item) => {
              const image = images.find(img => img.id === item.id);
              return (
                <Card key={item.id} className="overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl border-accent/40">
                    {image && (
                         <Image
                            src={image.imageUrl}
                            alt={image.description}
                            width={400}
                            height={300}
                            className="w-full object-cover aspect-[4/3]"
                            data-ai-hint={image.imageHint}
                        />
                    )}
                  <CardHeader>
                    <CardTitle className="text-xl font-semibold text-secondary">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground/80">{item.description}</p>
                  </CardContent>
                </Card>
              )
            })}
        </div>
      </div>
    </section>
  );
}
