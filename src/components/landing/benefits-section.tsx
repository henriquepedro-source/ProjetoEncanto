import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, Gift, Recycle, Sparkles, Users, Wallet } from "lucide-react";

const benefits = [
  {
    icon: <Wallet className="w-8 h-8 text-primary" />,
    title: "Aprender a decorar gastando pouco",
  },
  {
    icon: <Sparkles className="w-8 h-8 text-primary" />,
    title: "Criar ambientes aconchegantes",
  },
  {
    icon: <Home className="w-8 h-8 text-primary" />,
    title: "Viver o espírito natalino no lar",
  },
  {
    icon: <Users className="w-8 h-8 text-primary" />,
    title: "Inspirar a família",
  },
  {
    icon: <Recycle className="w-8 h-8 text-primary" />,
    title: "Economizar e reaproveitar",
  },
  {
    icon: <Gift className="w-8 h-8 text-primary" />,
    title: "Transformar o simples em especial",
  },
];

export default function BenefitsSection() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto max-w-5xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            O que você vai conquistar
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card key={index} className="text-center border-2 border-accent/50 bg-white/30 shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader>
                <div className="mx-auto bg-accent/20 rounded-full p-3 w-fit">
                  {benefit.icon}
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="text-lg font-semibold text-secondary">
                  {benefit.title}
                </CardTitle>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
