import AnimatedSection from "./AnimatedSection";
import RippleButton from "./RippleButton";
import { Check } from "lucide-react";

const steps = [
  { num: "1️⃣", text: "Análise rápida: CAC atual, taxa de comparecimento, onde está o vazamento" },
  { num: "2️⃣", text: "Diagnóstico: problema no posicionamento, automação ou integração comercial?" },
  { num: "3️⃣", text: "Plano técnico (se houver fit): o que construir para tornar vendas previsíveis" },
];

const checks = [
  "Sem compromisso",
  "Sem pegadinha",
  "Se não houver fit, te direciono pra quem pode ajudar",
];

const FinalCTA = () => (
  <section className="section-padding relative overflow-hidden bg-background">
    {/* Animated glow */}
    <div
      className="pointer-events-none absolute inset-0 animate-gradient"
      style={{
        background:
          "radial-gradient(ellipse at 50% 50%, hsl(153 100% 50% / 0.06) 0%, transparent 50%)",
        backgroundSize: "200% 200%",
      }}
    />

    <div className="relative mx-auto max-w-3xl text-center">
      <AnimatedSection>
        <span className="mb-6 inline-block animate-pulse-glow rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
          Última Etapa
        </span>
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <h2 className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
          <span className="text-gradient-neon">DIAGNÓSTICO TÉCNICO</span>
        </h2>
        <p className="mb-10 text-lg text-dim">
          15 minutos que podem mudar como você escala vendas
        </p>
      </AnimatedSection>

      <AnimatedSection delay={0.2}>
        <div className="glass mb-10 rounded-2xl border border-primary/20 p-6 text-left sm:p-8">
          <h3 className="mb-6 text-center text-lg font-semibold text-foreground">
            O que vai acontecer:
          </h3>
          <div className="space-y-4">
            {steps.map((s, i) => (
              <AnimatedSection key={i} delay={0.3 + i * 0.1}>
                <div className="flex gap-3 text-sm text-dim sm:text-base">
                  <span className="shrink-0 text-lg">{s.num}</span>
                  <span className="leading-relaxed">{s.text}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.6}>
            <p className="mt-6 text-center text-sm italic" style={{ color: "hsl(45 100% 60%)" }}>
              ⚠️ Isso é diagnóstico técnico, não call motivacional.
            </p>
          </AnimatedSection>
        </div>
      </AnimatedSection>

      <AnimatedSection delay={0.4}>
        <RippleButton
          href="https://instagram.com/lucasrosa"
          className="btn-neon-lg animate-pulse-glow"
        >
          Agendar Diagnóstico Agora →
        </RippleButton>

        <div className="mt-6 space-y-1 text-sm text-dimmer">
          <p>Vagas limitadas — 8 diagnósticos/semana</p>
          <p>Priorizamos empresas que investem 5k+/mês em tráfego</p>
        </div>

        <div className="mt-8 flex flex-col items-center gap-2 sm:flex-row sm:justify-center sm:gap-6">
          {checks.map((c, i) => (
            <AnimatedSection key={i} delay={0.5 + i * 0.1}>
              <span className="flex items-center gap-2 text-sm text-dim">
                <Check className="h-4 w-4 text-primary" /> {c}
              </span>
            </AnimatedSection>
          ))}
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default FinalCTA;
