import { ArrowRight, Check } from "lucide-react";
import RippleButton from "./RippleButton";
import AnimatedSection from "./AnimatedSection";

const FinalCTA = () => {
  return (
    <section className="section-padding relative overflow-hidden bg-background">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <AnimatedSection>
          <p className="mb-4 text-sm font-bold tracking-[0.2em] text-primary uppercase">
            Última Etapa
          </p>
          <h2 className="mb-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            DIAGNÓSTICO TÉCNICO
          </h2>
          <p className="mb-12 text-muted-foreground font-medium">
            (Não é pra todo mundo)
          </p>
        </AnimatedSection>

        <div className="w-full h-px bg-border/50 max-w-xs mx-auto mb-12" />

        <AnimatedSection delay={0.1}>
          <h3 className="text-xl font-bold mb-8 text-foreground/90 tracking-wide">
            EM 15 MINUTOS VOCÊ VAI DESCOBRIR:
          </h3>

          <ul className="space-y-6 text-left max-w-xl mx-auto mb-12">
            {[
              "Quanto dinheiro você está queimando em tráfego mal estruturado",
              "Por que seus leads não comparecem ou não fecham",
              "Qual peça da estrutura está sabotando sua conversão"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-4">
                <Check className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                <span className="text-lg text-foreground/80">{item}</span>
              </li>
            ))}
          </ul>
        </AnimatedSection>

        <div className="w-full h-px bg-border/50 max-w-xs mx-auto mb-12" />

        <AnimatedSection delay={0.2}>
          <p className="text-lg leading-relaxed text-muted-foreground max-w-2xl mx-auto mb-12">
            Se fizer sentido trabalharmos juntos, você sai com um plano técnico do que construir para escalar vendas com previsibilidade nos próximos 60-90 dias.
          </p>

          <RippleButton
            href="https://instagram.com/ucasrosa"
            className="btn-neon-lg animate-pulse-glow flex items-center justify-center gap-2 w-full sm:w-auto mx-auto mb-12"
          >
            Quero Meu Diagnóstico
          </RippleButton>
        </AnimatedSection>

        <div className="w-full h-px bg-border/50 max-w-xs mx-auto mb-12" />

        <AnimatedSection delay={0.3}>
          <div className="bg-card/30 border border-border/50 rounded-xl p-8 max-w-2xl mx-auto backdrop-blur-sm">
            <h4 className="text-sm font-bold tracking-widest text-muted-foreground uppercase mb-6">
              CRITÉRIOS DE ACEITE
            </h4>
            <ul className="space-y-3 text-sm text-foreground/70 mb-8">
              <li>• Fatura mínimo 50k/mês</li>
              <li>• Investe pelo menos 5k/mês em tráfego pago</li>
              <li>• Quer previsibilidade, não promessa mágica</li>
            </ul>

            <div className="text-xs text-muted-foreground/60 space-y-1">
              <p>5/8 Vagas Preenchidas</p>
              <p>Sem pitch forçado</p>
              <p>Se não houver fit, te indico quem pode ajudar melhor</p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default FinalCTA;
