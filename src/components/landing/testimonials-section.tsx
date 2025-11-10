import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const testimonials = [
  {
    id: "testimonial_1",
    name: "Ana Clara",
    title: "Mãe e Arquiteta",
    quote: "Minha casa ficou linda e acolhedora, tudo com o que eu já tinha. Foi mágico ver a reação da minha família!",
  },
  {
    id: "testimonial_2",
    name: "Juliana S.",
    title: "Empreendedora",
    quote: "É incrível como ideias simples podem criar um clima tão especial. Transformei meu lar e economizei — melhor investimento do Natal.",
  },
  {
    id: "testimonial_3",
    name: "Marcos P.",
    title: "Professor",
    quote: "O e-book é muito prático e inspirador. As crianças adoraram participar das decorações. Recomendo demais!",
  },
];

function Rating({ count = 5 }) {
    return (
        <div className="flex items-center gap-0.5 text-accent">
            {Array.from({ length: count }).map((_, i) => (
                 <Star key={i} className="w-5 h-5 fill-current" />
            ))}
        </div>
    );
}

export default function TestimonialsSection() {
    const images = PlaceHolderImages;

  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto max-w-5xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            O que nossos leitores estão dizendo <span role="img" aria-label="chat bubble">💬</span>
          </h2>
        </div>
        <Carousel
            opts={{
                align: "start",
                loop: true,
            }}
            className="w-full"
        >
        <CarouselContent>
          {testimonials.map((testimonial) => {
              const image = images.find(img => img.id === testimonial.id);
              return (
                <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1 h-full">
                        <Card className="h-full flex flex-col justify-between p-6 bg-white/40 shadow-lg border-accent/30">
                            <div>
                                <Rating />
                                <CardContent className="p-0 pt-4">
                                    <p className="text-foreground/80 italic">“{testimonial.quote}”</p>
                                </CardContent>
                            </div>
                            <div className="flex items-center gap-4 mt-6">
                                <Avatar>
                                    {image && <AvatarImage src={image.imageUrl} alt={testimonial.name} data-ai-hint={image.imageHint} />}
                                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-bold text-secondary">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                                </div>
                            </div>
                        </Card>
                    </div>
                </CarouselItem>
              )
          })}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex"/>
        <CarouselNext className="hidden sm:flex"/>
        </Carousel>
      </div>
    </section>
  );
}
