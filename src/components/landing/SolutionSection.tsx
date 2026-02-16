import AnimatedSection from "./AnimatedSection";

const SolutionSection = () => (
  <section className="section-padding relative overflow-hidden">
    {/* Radial glow bg */}
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        background: "radial-gradient(ellipse at 50% 40%, hsl(153 100% 50% / 0.04) 0%, transparent 60%)",
      }}
    />

    <div className="relative mx-auto max-w-3xl text-center">
      <AnimatedSection>
        <span className="mb-6 inline-block animate-pulse-glow rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
          A Solução
        </span>
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <h2 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
          <span className="text-gradient-neon">ESTRUTURA DE INTENÇÃO</span>
        </h2>
      </AnimatedSection>

      <AnimatedSection delay={0.2}>
        <p className="mb-10 text-lg text-dim sm:text-xl">
          O sistema que separa marketing que gera volume de marketing que gera receita previsível
        </p>
      </AnimatedSection>

      <AnimatedSection delay={0.3}>
        <div className="space-y-6 text-left text-base leading-relaxed text-dim sm:text-lg">
          <p>
            Estrutura de Intenção é a integração entre posicionamento, automação, dados e processo comercial.
          </p>
          <p>
            É o que faz um lead chegar na reunião já 60% convencido. É o que transforma CAC em métrica previsível. É o que permite escalar investimento sem escalar risco.
          </p>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default SolutionSection;
