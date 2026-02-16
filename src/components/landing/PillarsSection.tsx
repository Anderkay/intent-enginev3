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
  <section className="section-padding bg-[#050a14] pt-0"> {/* Unified background with Hero/Solution */}
    <div className="mx-auto max-w-7xl px-4">
      <div className="w-full h-px bg-cyan-500/10 max-w-xs mx-auto mb-20" />

      <AnimatedSection className="mb-12 lg:mb-20 text-center">
        <h2 className="text-2xl sm:text-5xl font-black tracking-[0.1em] lg:tracking-[0.2em] text-white uppercase">
          OS 4 PILARES
        </h2>
      </AnimatedSection>

      <div className="grid gap-6 sm:gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((p, i) => (
          <AnimatedSection key={i} delay={i * 0.1}>
            <TiltCard className="bg-cyan-950/10 border border-white/5 group relative h-full cursor-default overflow-hidden rounded-2xl p-8 sm:p-10 hover:border-cyan-500/40 hover:shadow-[0_0_30px_rgba(6,182,212,0.1)] transition-all flex flex-col">
              <span className="pointer-events-none absolute right-6 top-4 select-none text-[5rem] font-black leading-none text-white/[0.03]">
                {p.num}
              </span>
              <span className="mb-8 inline-block p-4 rounded-2xl bg-cyan-500/10 text-cyan-400 group-hover:scale-110 transition-transform">
                {p.icon}
              </span>
              <h3 className="mb-4 text-lg font-black text-white uppercase tracking-wider leading-tight">{p.title}</h3>
              <p className="text-sm leading-relaxed text-blue-100/60 font-medium">{p.text}</p>
            </TiltCard>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default PillarsSection;
