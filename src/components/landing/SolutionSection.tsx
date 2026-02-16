import { Check, ArrowRight } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const SolutionSection = () => (
  <section className="section-padding relative overflow-hidden bg-background">
    {/* Radial glow bg */}
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        background: "radial-gradient(ellipse at 50% 40%, hsl(197 100% 50% / 0.05) 0%, transparent 60%)",
      }}
    />

    <div className="relative mx-auto max-w-7xl px-4 text-center">
      <AnimatedSection>
        <span className="mb-6 inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-cyan-400">
          A Solução
        </span>
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <h2 className="mb-6 text-3xl sm:text-5xl md:text-7xl font-black tracking-tight">
          <span className="text-cyan-500 uppercase">ESTRUTURA DE INTENÇÃO</span>
        </h2>
        <p className="mx-auto max-w-3xl text-sm sm:text-lg lg:text-xl text-blue-100/70 mb-16 font-medium px-4">
          O que separa empresas que escalam vendas de forma previsível daquelas que dependem de "mês bom" e "mês ruim".
        </p>
      </AnimatedSection>

      <div className="w-full h-px bg-cyan-500/20 max-w-xs mx-auto mb-16" />

      {/* IMAGINE ISSO */}
      <AnimatedSection delay={0.2}>
        <h3 className="text-xl font-black mb-10 text-white tracking-[0.2em] uppercase">
          IMAGINE ISSO:
        </h3>

        <div className="grid gap-6 sm:grid-cols-2 max-w-4xl mx-auto mb-16 text-left">
          {[
            "Você prevê quantas vendas vai fechar baseado no investimento em tráfego",
            "Leads chegam na reunião sabendo preço, benefícios e diferenciais",
            "Comercial para de reclamar da qualidade",
            "Você escala com confiança, não com medo"
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-4 p-5 rounded-2xl bg-cyan-950/20 border border-white/5 hover:border-cyan-500/30 transition-all group">
              <Check className="w-6 h-6 text-cyan-500 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
              <span className="text-lg text-blue-100/90 font-medium">{item}</span>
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
