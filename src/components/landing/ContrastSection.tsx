import AnimatedSection from "./AnimatedSection";
import { Check, X } from "lucide-react";

const rows = [
  ["Busca atenção", "Filtra intenção"],
  ["Mede engajamento", "Mede comparecimento e fechamento"],
  ["Depende do vendedor", "Sistema prepara decisão"],
  ["Tráfego → Lead → Torcer", "Tráfego → Filtro → Conversão"],
];

const forYou = [
  "Já fatura 50k/mês ou mais",
  "Já investe em tráfego pago",
  "Quer escalar com previsibilidade",
];

const notForYou = [
  "Está começando do zero",
  "Quer crescimento orgânico lento",
  "Acredita que venda é só talento",
];

const ContrastSection = () => (
  <section className="section-padding bg-contrast-bg">
    <div className="mx-auto max-w-5xl">
      <AnimatedSection className="mb-12 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-contrast-fg sm:text-4xl">
          Estrutura de Intenção vs Marketing Tradicional
        </h2>
      </AnimatedSection>

      {/* Table */}
      <div className="mb-16 overflow-hidden rounded-xl border border-contrast-fg/10">
        <div className="grid grid-cols-2 bg-contrast-fg/5 text-sm font-semibold text-contrast-fg">
          <div className="border-r border-contrast-fg/10 px-4 py-3 sm:px-6">Marketing Tradicional</div>
          <div className="px-4 py-3 sm:px-6">Estrutura de Intenção</div>
        </div>
        {rows.map((row, i) => (
          <AnimatedSection key={i} delay={i * 0.1}>
            <div className="grid grid-cols-2 border-t border-contrast-fg/10 text-sm">
              <div className="flex items-center gap-2 border-r border-contrast-fg/10 px-4 py-4 text-contrast-muted sm:px-6">
                <X className="h-4 w-4 shrink-0 text-destructive" />
                <span>{row[0]}</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-4 font-medium text-contrast-fg sm:px-6">
                <Check className="h-4 w-4 shrink-0 text-primary" />
                <span>{row[1]}</span>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>

      {/* Boxes */}
      <div className="grid gap-6 sm:grid-cols-2">
        <AnimatedSection delay={0.1}>
          <div className="rounded-xl border-2 border-primary/40 bg-primary/5 p-6 sm:p-8">
            <h3 className="mb-4 text-lg font-bold text-contrast-fg">ISSO É PRA VOCÊ SE:</h3>
            <ul className="space-y-3">
              {forYou.map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-contrast-fg/80">
                  <Check className="h-4 w-4 shrink-0 text-primary" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <div className="rounded-xl border-2 border-destructive/40 bg-destructive/5 p-6 sm:p-8">
            <h3 className="mb-4 text-lg font-bold text-contrast-fg">ISSO NÃO É PRA VOCÊ SE:</h3>
            <ul className="space-y-3">
              {notForYou.map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-contrast-fg/80">
                  <X className="h-4 w-4 shrink-0 text-destructive" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>
      </div>
    </div>
  </section>
);

export default ContrastSection;
