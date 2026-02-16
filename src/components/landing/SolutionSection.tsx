import { Check, ArrowRight } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const SolutionSection = () => (
  <section className="section-padding relative overflow-hidden bg-background">
    {/* Radial glow bg */}
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        background: "radial-gradient(ellipse at 50% 40%, hsl(153 100% 50% / 0.04) 0%, transparent 60%)",
      }}
    />

    <div className="relative mx-auto max-w-7xl px-4 text-center">
      <AnimatedSection>
        <span className="mb-6 inline-block animate-pulse-glow rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
          A Solução
        </span>
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <h2 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
          <span className="text-gradient-neon">ESTRUTURA DE INTENÇÃO</span>
        </h2>
        <p className="mx-auto max-w-3xl text-lg text-dim sm:text-xl mb-16">
          O que separa empresas que escalam vendas de forma previsível daquelas que dependem de "mês bom" e "mês ruim".
        </p>
      </AnimatedSection>

      <div className="w-full h-px bg-border/50 max-w-xs mx-auto mb-16" />

      {/* IMAGINE ISSO */}
      <AnimatedSection delay={0.2}>
        <h3 className="text-xl font-bold mb-10 text-foreground/90 tracking-wide uppercase">
          IMAGINE ISSO:
        </h3>

        <div className="grid gap-6 sm:grid-cols-2 max-w-4xl mx-auto mb-16 text-left">
          {[
            "Você prevê quantas vendas vai fechar baseado no investimento em tráfego",
            "Leads chegam na reunião sabendo preço, benefícios e diferenciais",
            "Comercial para de reclamar da qualidade",
            "Você escala com confiança, não com medo"
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-4 p-4 rounded-xl hover:bg-card/30 transition-colors border border-transparent hover:border-primary/10">
              <Check className="w-6 h-6 text-primary shrink-0 mt-0.5" />
              <span className="text-lg text-foreground/80">{item}</span>
            </div>
          ))}
        </div>
      </AnimatedSection>

      <div className="w-full h-px bg-border/50 max-w-xs mx-auto mb-16" />

      {/* DEFINITION */}
      <AnimatedSection delay={0.3}>
        <div className="max-w-3xl mx-auto space-y-6">
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
            Isso é Estrutura de Intenção.
          </h3>
          <p className="text-lg sm:text-xl leading-relaxed text-muted-foreground">
            Posicionamento, automação, dados e comercial integrados para transformar marketing em ferramenta de vendas previsível.
          </p>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default SolutionSection;
