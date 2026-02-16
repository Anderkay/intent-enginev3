import { XCircle } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import TiltCard from "./TiltCard";

const problems = [
  {
    icon: <XCircle className="h-8 w-8 text-destructive" />,
    text: "Você investe em tráfego mas não consegue prever quantas vendas vai fechar",
  },
  {
    icon: <XCircle className="h-8 w-8 text-destructive" />,
    text: "Taxa de comparecimento está abaixo de 50% e você não sabe por quê",
  },
  {
    icon: <XCircle className="h-8 w-8 text-destructive" />,
    text: "Marketing gera volume mas comercial reclama da qualidade do lead",
  },
];

const ProblemSection = () => (
  <section id="problema" className="section-padding bg-background">
    <div className="mx-auto max-w-7xl">
      <AnimatedSection className="mb-16 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
          Você reconhece esses sinais?
        </h2>
      </AnimatedSection>

      <div className="mb-12 grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {problems.map((p, i) => (
          <AnimatedSection key={i} delay={i * 0.15}>
            <TiltCard className="glass group h-full cursor-default rounded-xl p-6 sm:p-8 hover:border-primary/50 hover:glow-neon flex flex-col items-start text-left">
              <span className="mb-4 inline-block transition-transform duration-300 group-hover:animate-[shake_0.5s_ease-in-out]">
                {p.icon}
              </span>
              <p className="text-base sm:text-lg font-medium leading-relaxed text-foreground/90">
                {p.text}
              </p>
            </TiltCard>
          </AnimatedSection>
        ))}
      </div>

      <AnimatedSection className="text-center" delay={0.3}>
        <p className="mx-auto max-w-3xl text-xl italic leading-relaxed text-blue-100/70 sm:text-2xl">
          <span className="text-cyan-500 font-bold uppercase tracking-widest">
            "Isso acontece porque você construiu marketing para gerar atenção — não intenção."
          </span>
        </p>
      </AnimatedSection>
    </div>
  </section>
);

export default ProblemSection;
