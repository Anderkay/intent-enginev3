import AnimatedSection from "./AnimatedSection";
import { Check, X, ArrowRight, BarChart3, TrendingUp, AlertTriangle } from "lucide-react";

const ContrastSection = () => (
  <section className="section-padding bg-background relative overflow-hidden">
    <div className="mx-auto max-w-7xl">
      <AnimatedSection className="mb-12 lg:mb-16 text-center px-4">
        <h2 className="text-2xl sm:text-5xl font-bold tracking-tight text-foreground uppercase">
          Qual caminho escolher?
        </h2>
      </AnimatedSection>

      <div className="grid gap-6 sm:gap-8 md:grid-cols-2 items-stretch mb-16 sm:mb-24">
        {/* Left Card: Old Way */}
        <AnimatedSection delay={0.1}>
          <div className="h-full flex flex-col rounded-3xl border border-white/5 bg-white/[0.02] p-8 sm:p-10 text-muted-foreground transition-all hover:bg-white/[0.04] opacity-80 backdrop-blur-sm">
            <div className="mb-8 flex items-start justify-between">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white/70 mb-3 uppercase tracking-wider">
                  Marketing Tradicional
                </h3>
                <span className="inline-block rounded-full bg-white/5 px-3 py-1 text-[10px] font-bold text-white/40 uppercase tracking-widest">
                  O que a maioria faz
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-destructive/10 text-destructive/70">
                <AlertTriangle className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
            </div>

            <div className="space-y-8 flex-grow">
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-white/30">
                  O Processo
                </h4>
                <div className="flex items-center gap-3 text-white/60 font-medium text-sm sm:text-base">
                  <span>Tráfego</span>
                  <ArrowRight className="w-4 h-4 text-white/20" />
                  <span>Lead</span>
                  <ArrowRight className="w-4 h-4 text-white/20" />
                  <span className="text-destructive/60">Torcer</span>
                </div>
              </div>

              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-white/30">
                  O que mede
                </h4>
                <ul className="space-y-3 text-sm font-medium">
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/20" /> Curtidas
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/20" /> Comentários
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/20" /> Alcance
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-white/5 pt-8 mt-10">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-3 text-white/30">
                O Resultado
              </h4>
              <p className="text-lg sm:text-xl font-medium text-white/50">
                Imprevisível. <span className="text-white/30 text-sm sm:text-base font-normal">Sua escala é baseada em sorte.</span>
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* Right Card: New Way */}
        <AnimatedSection delay={0.2}>
          <div className="h-full flex flex-col rounded-3xl border-2 border-cyan-500 bg-cyan-950/20 relative overflow-hidden p-8 sm:p-10 shadow-[0_0_50px_-10px_rgba(6,182,212,0.3)] transition-all group hover:scale-[1.02]">
            <div className="absolute inset-0 bg-cyan-500/5 pointer-events-none" />

            <div className="mb-8 flex items-start justify-between relative z-10">
              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-white mb-3">
                  Estrutura de Intenção
                </h3>
                <span className="inline-block rounded-full bg-cyan-500 px-4 py-1.5 text-[10px] font-black text-white uppercase tracking-widest shadow-[0_0_20px_rgba(6,182,212,0.6)]">
                  Recomendado
                </span>
              </div>
              <div className="p-3 rounded-2xl bg-cyan-500/20 text-cyan-400 group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
            </div>

            <div className="space-y-8 flex-grow relative z-10">
              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-cyan-500/70">
                  O Processo
                </h4>
                <div className="flex flex-wrap items-center gap-3 text-white font-bold text-sm sm:text-lg">
                  <span>Tráfego</span>
                  <ArrowRight className="w-4 h-4 text-cyan-500" />
                  <span>Filtro</span>
                  <ArrowRight className="w-4 h-4 text-cyan-500" />
                  <span>Pré-venda</span>
                  <ArrowRight className="w-4 h-4 text-cyan-500" />
                  <span className="text-cyan-400 underline decoration-cyan-500">Conversão</span>
                </div>
              </div>

              <div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 text-cyan-500/70">
                  O que mede
                </h4>
                <ul className="space-y-3 text-sm sm:text-base text-blue-100/90 font-medium">
                  <li className="flex items-center gap-3">
                    <BarChart3 className="w-5 h-5 text-cyan-500" /> Taxa de comparecimento
                  </li>
                  <li className="flex items-center gap-3">
                    <BarChart3 className="w-5 h-5 text-cyan-500" /> CAC por venda fechada
                  </li>
                  <li className="flex items-center gap-3">
                    <BarChart3 className="w-5 h-5 text-cyan-500" /> Tempo de payback
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-white/10 pt-8 mt-10 relative z-10">
              <h4 className="text-[10px] font-black uppercase tracking-[0.2em] mb-3 text-cyan-500/70">
                O Resultado
              </h4>
              <p className="text-lg sm:text-xl font-black text-white">
                Previsível. <span className="text-blue-100/60 font-medium">Você escala investimento com confiança.</span>
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* Qualification Section */}
      <AnimatedSection delay={0.3}>
        <div className="text-center mb-16">
          <h2 className="text-2xl font-black tracking-tight text-white sm:text-4xl uppercase">
            Estrutura de Intenção funciona para você?
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 max-w-4xl mx-auto">
          {/* SIM Column */}
          <div className="rounded-2xl border border-cyan-500/20 bg-cyan-950/10 p-8 sm:p-10 hover:bg-cyan-900/20 transition-all group">
            <h3 className="mb-8 text-xl sm:text-2xl font-black text-cyan-400 flex items-center gap-3 uppercase tracking-wider">
              <Check className="w-6 h-6 sm:w-8 sm:h-8" /> Você está pronto se:
            </h3>
            <ul className="space-y-5">
              {[
                "Já fatura 50k/mês ou mais",
                "Já investe em tráfego pago",
                "Quer escalar com previsibilidade",
                "Entende que sistema vence talento"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4 text-base sm:text-lg text-blue-100/80 font-medium leading-tight">
                  <Check className="w-5 h-5 text-cyan-500 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* NAO Column */}
          <div className="rounded-2xl border border-destructive/10 bg-destructive/5 p-8 sm:p-10 hover:bg-destructive/10 transition-all group">
            <h3 className="mb-8 text-xl sm:text-2xl font-black text-destructive/60 flex items-center gap-3 uppercase tracking-wider">
              <X className="w-6 h-6 sm:w-8 sm:h-8" /> Não é o momento se:
            </h3>
            <ul className="space-y-5">
              {[
                "Está validando a oferta ainda",
                "Prefere crescimento orgânico lento",
                "Não tem budget pra estruturar",
                "Acha que venda é só dom"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4 text-base sm:text-lg text-white/40 font-medium leading-tight">
                  <X className="w-5 h-5 text-destructive/40 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default ContrastSection;
