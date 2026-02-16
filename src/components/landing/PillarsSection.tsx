import AnimatedSection from "./AnimatedSection";
import TiltCard from "./TiltCard";

const pillars = [
  {
    num: "01",
    icon: "🎯",
    title: "Posicionamento que Filtra",
    text: "Copy e oferta estruturada para excluir curioso antes dele virar custo de CAC.",
  },
  {
    num: "02",
    icon: "🤖",
    title: "Automação de Pré-Qualificação",
    text: "IA + sequências + tracking que preparam decisão antes da reunião.",
  },
  {
    num: "03",
    icon: "⚙️",
    title: "Integração Marketing ↔ Comercial",
    text: "CRM sincronizado, follow-up automatizado, scripts alinhados com a campanha.",
  },
  {
    num: "04",
    icon: "📊",
    title: "Métrica de Previsibilidade",
    text: "CAC, LTV, conversão por etapa. Marketing vira ciência, não tentativa.",
  },
];

const PillarsSection = () => (
  <section className="section-padding bg-background">
    <div className="mx-auto max-w-6xl">
      <AnimatedSection className="mb-16 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Os 4 Pilares
        </h2>
      </AnimatedSection>

      <div className="grid gap-6 sm:grid-cols-2">
        {pillars.map((p, i) => (
          <AnimatedSection key={i} delay={i * 0.12}>
            <TiltCard className="glass group relative h-full cursor-default overflow-hidden rounded-xl p-8 hover:border-primary/50 hover:glow-neon">
              <span className="pointer-events-none absolute right-4 top-2 select-none text-[5rem] font-black leading-none text-foreground/[0.03]">
                {p.num}
              </span>
              <span className="mb-4 inline-block text-3xl">{p.icon}</span>
              <h3 className="mb-2 text-xl font-bold text-foreground">{p.title}</h3>
              <p className="text-sm leading-relaxed text-dim">{p.text}</p>
            </TiltCard>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default PillarsSection;
