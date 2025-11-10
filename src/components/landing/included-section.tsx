import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { BookOpen, Gift, ClipboardCheck, Wand2, Eye } from "lucide-react";

const includedItems = [
  {
    icon: <BookOpen className="w-8 h-8 text-primary" />,
    text: "E-book com 50 ideias criativas",
  },
  {
    icon: <Gift className="w-8 h-8 text-primary" />,
    text: "+50 ideias bônus exclusivas",
  },
  {
    icon: <ClipboardCheck className="w-8 h-8 text-primary" />,
    text: "Checklist natalino",
  },
  {
    icon: <Wand2 className="w-8 h-8 text-primary" />,
    text: "Tutoriais simples e práticos",
  },
  {
    icon: <Eye className="w-8 h-8 text-primary" />,
    text: "Inspirações visuais",
  },
];

export default function IncludedSection() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto max-w-5xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Tudo o que você recebe por apenas <span className="text-primary">R$9,90</span>:
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {includedItems.map((item, index) => (
            <Card key={index} className="bg-transparent border-0 shadow-none">
              <CardHeader className="flex flex-row items-center gap-4 p-4">
                 <div className="bg-accent/20 rounded-lg p-3">
                    {item.icon}
                 </div>
                 <p className="text-lg font-semibold text-secondary">{item.text}</p>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
