import AnimatedSection from "./AnimatedSection";
import { Check, X, ArrowRight, BarChart3, TrendingUp, AlertTriangle } from "lucide-react";

const ContrastSection = () => (
  <section className="section-padding bg-background relative overflow-hidden">
    <div className="mx-auto max-w-7xl">
      <AnimatedSection className="mb-16 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
          Qual caminho você vai escolher?
        </h2>
      </AnimatedSection>

      <div className="grid gap-6 sm:gap-8 md:grid-cols-2 items-stretch mb-16 sm:mb-24">
        {/* Left Card: Old Way */}
        <AnimatedSection delay={0.1}>
          <div className="h-full flex flex-col rounded-2xl border-2 border-dashed border-muted bg-card/30 p-6 sm:p-8 text-muted-foreground transition-all hover:bg-card/50 hover:opacity-100 opacity-90">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground/80 mb-2">
                  Marketing Tradicional
                </h3>
                <span className="inline-block rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                  O que a maioria faz
                </span>
              </div>
              <div className="p-2 rounded-full bg-destructive/10 text-destructive">
                <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
            </div>

            <div className="space-y-6 flex-grow">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest mb-3 text-muted-foreground/70">
                  O Processo
                </h4>
                <div className="flex items-center gap-2 text-foreground/80 font-medium text-sm sm:text-base">
                  <span>Tráfego</span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground" />
                  <span>Lead</span>
                  <ArrowRight className="w-4 h-4 text-muted-foreground" />
                  <span className="text-destructive">Torcer</span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest mb-3 text-muted-foreground/70">
                  O que mede
                </h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground" /> Curtidas
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground" /> Comentários
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground" /> Alcance
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-border/50 pt-6 mt-8">
              <h4 className="text-xs font-bold uppercase tracking-widest mb-2 text-muted-foreground/70">
                O Resultado
              </h4>
              <p className="text-base sm:text-lg font-medium text-foreground/80">
                Imprevisível. <span className="text-muted-foreground text-sm sm:text-base font-normal">Você não sabe quantas vendas vai fechar.</span>
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* Right Card: New Way */}
        <AnimatedSection delay={0.2}>
          <div className="h-full flex flex-col rounded-2xl border-2 border-primary bg-card/80 relative overflow-hidden p-6 sm:p-8 shadow-[0_0_40px_-10px_hsl(var(--primary)/0.2)] hover:shadow-[0_0_60px_-10px_hsl(var(--primary)/0.3)] transition-all">
            <div className="absolute inset-0 bg-primary/5 pointer-events-none" />

            <div className="mb-6 flex items-start justify-between relative z-10">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
                  Estrutura de Intenção
                </h3>
                <span className="inline-block rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground uppercase tracking-wider shadow-[0_0_15px_hsl(var(--primary)/0.5)]">
                  Recomendado
                </span>
              </div>
              <div className="p-2 rounded-full bg-primary/20 text-primary animate-pulse-glow">
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
            </div>

            <div className="space-y-6 flex-grow relative z-10">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest mb-3 text-primary">
                  O Processo
                </h4>
                <div className="flex flex-wrap items-center gap-2 text-foreground font-bold text-sm sm:text-base">
                  <span>Tráfego</span>
                  <ArrowRight className="w-4 h-4 text-primary" />
                  <span>Filtro</span>
                  <ArrowRight className="w-4 h-4 text-primary" />
                  <span>Pré-venda</span>
                  <ArrowRight className="w-4 h-4 text-primary" />
                  <span className="text-primary">Conversão</span>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest mb-3 text-primary">
                  O que mede
                </h4>
                <ul className="space-y-2 text-sm text-foreground/90">
                  <li className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-primary" /> Taxa de comparecimento
                  </li>
                  <li className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-primary" /> CAC por venda fechada
                  </li>
                  <li className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-primary" /> Tempo de payback
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-primary/20 pt-6 mt-8 relative z-10">
              <h4 className="text-xs font-bold uppercase tracking-widest mb-2 text-primary">
                O Resultado
              </h4>
              <p className="text-base sm:text-lg font-bold text-foreground">
                Previsível. <span className="text-foreground/80 font-normal">Você escala investimento com confiança.</span>
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>

      {/* Qualification Section */}
      <AnimatedSection delay={0.3}>
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Estrutura de Intenção funciona para você?
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 max-w-4xl mx-auto">
          {/* SIM Column */}
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-6 sm:p-8 hover:bg-primary/10 transition-colors">
            <h3 className="mb-6 text-lg sm:text-xl font-bold text-primary flex items-center gap-2">
              <Check className="w-5 h-5 sm:w-6 sm:h-6" /> Você está pronto se:
            </h3>
            <ul className="space-y-4">
              {[
                "Já fatura 50k/mês ou mais",
                "Já investe em tráfego pago",
                "Quer escalar com previsibilidade",
                "Entende que sistema vence talento"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-foreground/90">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* NAO Column */}
          <div className="rounded-xl border border-destructive/20 bg-destructive/5 p-6 sm:p-8 hover:bg-destructive/10 transition-colors">
            <h3 className="mb-6 text-lg sm:text-xl font-bold text-destructive flex items-center gap-2">
              <X className="w-5 h-5 sm:w-6 sm:h-6" /> Não é o momento se:
            </h3>
            <ul className="space-y-4">
              {[
                "Está validando a oferta ainda",
                "Prefere crescimento orgânico lento",
                "Não tem budget pra estruturar",
                "Acha que venda é só dom"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm sm:text-base text-muted-foreground">
                  <X className="w-5 h-5 text-destructive/70 shrink-0 mt-0.5" />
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
