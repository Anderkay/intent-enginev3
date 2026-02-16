import { Instagram } from "lucide-react";

const Footer = () => (
  <footer className="bg-background px-4 py-16 text-center">
    <h3 className="mb-1 text-lg font-bold text-foreground">Lucas Rosa</h3>
    <p className="mb-6 text-sm text-dim">
      Estruturador de Sistemas de Conversão Previsível
    </p>
    <p className="mx-auto mb-8 max-w-md text-xs leading-relaxed text-dimmer">
      5 anos operando tráfego, automação, funis e integração comercial.
      Especialista em tecnologia aplicada a marketing orientado para vendas.
    </p>
    <a
      href="https://instagram.com/lucasrosa"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-sm text-dim transition-colors duration-300 hover:text-primary"
    >
      <Instagram className="h-4 w-4" />
      @lucasrosa
    </a>
    <p className="mt-8 text-xs text-dimmer">
      © 2025 Lucas Rosa. Estrutura de Intenção™
    </p>
  </footer>
);

export default Footer;
