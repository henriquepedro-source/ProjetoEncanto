import { Check } from 'lucide-react';

const features = [
    "50 ideias principais + 50 bônus",
    "Tutoriais simples",
    "Dicas sustentáveis",
    "Checklist natalino",
    "Visual inspirador"
]

export default function ProductSection() {
    return (
        <section className="py-16 sm:py-24 bg-white/50">
            <div className="container mx-auto max-w-6xl px-4">
                 <div className="grid grid-cols-1 gap-12 items-center">
                     <div className="lg:pl-8 text-center">
                        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-6">
                            Encantos de Natal — <br/>100 ideias pra um Natal inesquecível
                        </h2>
                        <ul className="space-y-4 inline-block text-left max-w-md mx-auto">
                           {features.map((feature, index) => (
                               <li key={index} className="flex items-start gap-3">
                                   <div className="bg-green-100 rounded-full p-1 mt-1">
                                    <Check className="w-4 h-4 text-green-700"/>
                                   </div>
                                   <span className="text-lg text-foreground/80">{feature}</span>
                               </li>
                           ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
