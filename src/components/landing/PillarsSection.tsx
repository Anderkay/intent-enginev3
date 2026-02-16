import { Target, Bot, Settings, ChartBar } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import TiltCard from "./TiltCard";

const pillars = [
  {
    num: "01",
    icon: <Target className="h-10 w-10 text-primary" />,
    title: "POSICIONAMENTO QUE FILTRA",
    text: "Copy e oferta que repelem curioso e atraem comprador. Menos volume. Mais intenção.",
  },
  {
    num: "02",
    icon: <Bot className="h-10 w-10 text-primary" />,
    title: "AUTOMAÇÃO DE PRÉ-QUALIFICAÇÃO",
    text: "Sequências, IA e tracking educam o lead antes da reunião. Comercial entra pra fechar, não pra convencer.",
  },
  {
    num: "03",
    icon: <Settings className="h-10 w-10 text-primary" />,
    title: "INTEGRAÇÃO MARKETING ↔ COMERCIAL",
    text: "CRM sincronizado, scripts alinhados, follow-up automático. Zero desconexão entre promessa e entrega.",
  },
  {
    num: "04",
    icon: <ChartBar className="h-10 w-10 text-primary" />,
    title: "MÉTRICA DE PREVISIBILIDADE",
    text: "CAC, LTV e conversão por etapa rastreados. Marketing vira ciência, não tentativa.",
  },
];

const PillarsSection = () => (
  <section className="section-padding bg-background pt-0"> {/* Removed top padding to merge visually with Solution */}
    <div className="mx-auto max-w-7xl px-4">
      <div className="w-full h-px bg-border/50 max-w-xs mx-auto mb-16" />

      <AnimatedSection className="mb-16 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl uppercase">
          OS 4 PILARES
        </h2>
      </AnimatedSection>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((p, i) => (
          <AnimatedSection key={i} delay={i * 0.1}>
            <TiltCard className="glass group relative h-full cursor-default overflow-hidden rounded-xl p-6 sm:p-8 hover:border-primary/50 hover:glow-neon flex flex-col">
              <span className="pointer-events-none absolute right-4 top-2 select-none text-[4rem] font-black leading-none text-foreground/[0.03]">
                {p.num}
              </span>
              <span className="mb-6 inline-block p-3 rounded-lg bg-primary/10 text-primary">{p.icon}</span>
              <h3 className="mb-3 text-lg font-bold text-foreground uppercase tracking-wide">{p.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{p.text}</p>
            </TiltCard>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default PillarsSection;
