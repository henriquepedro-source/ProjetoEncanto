import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqItems = [
  {
    question: "Preciso ter experiência com decoração?",
    answer:
      "Não! As ideias são pensadas para todos, desde iniciantes até quem já tem mais prática. Os tutoriais são simples e diretos.",
  },
  {
    question: "Posso aplicar em apartamento pequeno?",
    answer:
      "Com certeza! Muitas dicas são focadas em aproveitar bem os espaços e criar um clima aconchegante, independentemente do tamanho do seu lar.",
  },
  {
    question: "O material vem com imagens de referência?",
    answer:
      "Sim! O e-book é rico em imagens inspiradoras para você visualizar como as decorações podem ficar na sua casa.",
  },
  {
    question: "Recebo o e-book imediatamente após o pagamento?",
    answer:
      "Sim! O acesso é imediato. Assim que o pagamento for confirmado, você receberá o link para download no seu e-mail.",
  },
  {
    question: "Posso ler pelo celular?",
    answer:
      "Sim, o e-book é em formato PDF e pode ser lido em qualquer dispositivo: celular, tablet ou computador.",
  },
  {
    question: "Há custo adicional?",
    answer:
      "Não, o pagamento de R$9,90 é único e te dá acesso vitalício ao material, incluindo futuras atualizações.",
  },
];

export default function FaqSection() {
  return (
    <section className="py-16 sm:py-24 bg-white/50">
      <div className="container mx-auto max-w-3xl px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Dúvidas mais comuns
          </h2>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {faqItems.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border-b-2 border-accent/30">
              <AccordionTrigger className="text-lg font-semibold text-left hover:no-underline text-secondary">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-base text-foreground/80 pt-2">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
