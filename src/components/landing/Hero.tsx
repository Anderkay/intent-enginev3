import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import RippleButton from "./RippleButton";

const Hero = () => {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* Animated grid background */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="animate-grid absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div
          className="animate-gradient absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, hsl(153 100% 50% / 0.06) 0%, transparent 60%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6 text-xs font-medium uppercase tracking-[0.3em] text-primary sm:text-sm"
        >
          Para empresários que já faturam 50K/mês ou mais
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mb-2 text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Você não precisa
          <br />
          de mais tráfego.
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mb-8 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
        >
          <span className="text-gradient-neon">Precisa de Estrutura de Intenção.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-dim sm:text-lg md:text-xl"
        >
          O sistema que usa posicionamento, automação e dados para transformar marketing em receita previsível — sem depender do talento do vendedor.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="flex flex-col items-center gap-4"
        >
          <RippleButton
            href="https://instagram.com/lucasrosa"
            className="btn-neon-lg animate-pulse-glow"
          >
            Agendar Diagnóstico Técnico →
          </RippleButton>

          <p className="text-xs text-dimmer">
            15 minutos • Sem compromisso • Vagas limitadas
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-16"
        >
          <a
            href="#problema"
            className="inline-flex flex-col items-center gap-2 text-xs text-dimmer transition-colors hover:text-dim"
          >
            <span>Descubra como funciona</span>
            <ChevronDown className="h-5 w-5 animate-float" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
