import AnimatedSection from "./AnimatedSection";
import TiltCard from "./TiltCard";

const problems = [
  {
    icon: "❌",
    title: "Você investe em tráfego",
    text: "mas não consegue prever quantas vendas vai fechar",
  },
  {
    icon: "❌",
    title: "Taxa de comparecimento",
    text: "está abaixo de 50% e você não sabe por quê",
  },
  {
    icon: "❌",
    title: "Marketing gera volume",
    text: "mas comercial reclama da qualidade do lead",
  },
];

const ProblemSection = () => (
  <section id="problema" className="section-padding bg-background">
    <div className="mx-auto max-w-6xl">
      <AnimatedSection className="mb-16 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
          Por que seu marketing não gera vendas previsíveis?
        </h2>
      </AnimatedSection>

      <div className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {problems.map((p, i) => (
          <AnimatedSection key={i} delay={i * 0.15}>
            <TiltCard className="glass group h-full cursor-default rounded-xl p-8 hover:border-primary/50 hover:glow-neon">
              <span className="mb-4 inline-block text-3xl transition-transform duration-300 group-hover:animate-[shake_0.5s_ease-in-out]">
                {p.icon}
              </span>
              <h3 className="mb-2 text-lg font-semibold text-foreground">{p.title}</h3>
              <p className="text-sm leading-relaxed text-dim">{p.text}</p>
            </TiltCard>
          </AnimatedSection>
        ))}
      </div>

      <AnimatedSection className="text-center" delay={0.3}>
        <p className="mx-auto max-w-3xl text-xl italic leading-relaxed text-dim sm:text-2xl">
          <span className="text-gradient-neon font-medium">
            "Isso acontece porque você construiu marketing para gerar atenção — não intenção."
          </span>
        </p>
      </AnimatedSection>
    </div>
  </section>
);

export default ProblemSection;
