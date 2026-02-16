import { ArrowRight, Check } from "lucide-react";
import RippleButton from "./RippleButton";
import AnimatedSection from "./AnimatedSection";

const FinalCTA = () => {
  return (
    <section className="section-padding relative overflow-hidden bg-[#050a14]">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <AnimatedSection>
          <p className="mb-4 text-sm font-black tracking-[0.3em] text-cyan-500 uppercase">
            Última Etapa
          </p>
          <h2 className="mb-6 text-4xl font-black tracking-tight text-white sm:text-6xl uppercase">
            DIAGNÓSTICO TÉCNICO
          </h2>
          <p className="mb-12 text-blue-100/60 font-medium italic">
            (Não é pra todo mundo)
          </p>
        </AnimatedSection>

        <div className="w-full h-px bg-cyan-500/10 max-w-xs mx-auto mb-16" />

        <AnimatedSection delay={0.1}>
          <h3 className="text-xl font-black mb-12 text-white tracking-[0.2em] uppercase">
            EM 15 MINUTOS VOCÊ VAI DESCOBRIR:
          </h3>

          <ul className="space-y-6 text-left max-w-xl mx-auto mb-16">
            {[
              "Quanto dinheiro você está queimando em tráfego mal estruturado",
              "Por que seus leads não comparecem ou não fecham",
              "Qual peça da estrutura está sabotando sua conversão"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-4 p-4 rounded-xl hover:bg-cyan-950/20 transition-colors border border-transparent hover:border-cyan-500/10">
                <Check className="w-6 h-6 text-cyan-500 shrink-0 mt-0.5" />
                <span className="text-lg text-blue-100/80 font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </AnimatedSection>

        <div className="w-full h-px bg-cyan-500/10 max-w-xs mx-auto mb-16" />

        <AnimatedSection delay={0.2}>
          <p className="text-lg sm:text-xl leading-relaxed text-blue-100/70 max-w-2xl mx-auto mb-16 font-medium">
            Se fizer sentido trabalharmos juntos, você sai com um plano técnico do que construir para escalar vendas com previsibilidade nos próximos 60-90 dias.
          </p>

          <RippleButton
            href="https://instagram.com/ucasrosa"
            className="btn-neon px-12 py-6 text-xl min-w-[320px] justify-center"
          >
            Quero Meu Diagnóstico
          </RippleButton>
        </AnimatedSection>

        <div className="w-full h-px bg-cyan-500/10 max-w-xs mx-auto mt-20 mb-16" />

        <AnimatedSection delay={0.3}>
          <div className="bg-cyan-950/20 border border-white/5 rounded-2xl p-8 sm:p-12 max-w-2xl mx-auto backdrop-blur-sm">
            <h4 className="text-[10px] font-black tracking-[0.3em] text-cyan-500/70 uppercase mb-8">
              CRITÉRIOS DE ACEITE
            </h4>
            <ul className="space-y-4 text-sm sm:text-base text-blue-100/80 mb-10 font-medium">
              <li className="flex items-center gap-3 justify-center text-center">• Fatura mínimo 50k/mês</li>
              <li className="flex items-center gap-3 justify-center text-center">• Investe pelo menos 5k/mês em tráfego pago</li>
              <li className="flex items-center gap-3 justify-center text-center">• Quer previsibilidade, não promessa mágica</li>
            </ul>

            <div className="text-[10px] text-cyan-500/40 space-y-2 font-black uppercase tracking-widest">
              <p>5/8 Vagas Preenchidas</p>
              <p>Sem pitch forçado • Foco em valor técnico</p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default FinalCTA;
