import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import RippleButton from "./RippleButton";
import TechBackground from "./TechBackground";

const Hero = () => {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#08080c]">
      {/* Layer 0: Sensory Flow Background */}
      <TechBackground />

      {/* Layer 1: UI Content */}
      <div className="relative z-20 mx-auto max-w-4xl px-4 text-center">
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
          className="mb-2 text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl"
        >
          Você não precisa
          <br />
          de mais tráfego.
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mb-8 text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl"
        >
          <span className="text-gradient-neon">Precisa de Estrutura de Intenção.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mx-auto mb-10 max-w-2xl text-sm leading-relaxed text-dim sm:text-lg font-medium"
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
            href="https://instagram.com/ucasrosa"
            className="btn-neon animate-pulse-glow flex items-center gap-2 sm:px-8 sm:py-4 sm:text-lg relative"
          >
            Agendar Diagnóstico Técnico
          </RippleButton>

          <p className="text-xs text-dimmer">
            15 minutos • 5/8 Vagas Preenchidas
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
