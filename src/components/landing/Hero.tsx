import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import RippleButton from "./RippleButton";

const Hero = () => {
  return (
    <section className="relative flex min-h-screen pt-24 pb-12 lg:pt-0 lg:pb-0 items-center justify-center overflow-hidden bg-[#020617]">
      {/* Responsive Background Strategy */}
      {/* Desktop Background: Hidden on mobile, shown on lg */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center lg:bg-right no-repeat hidden lg:block"
        style={{
          backgroundImage: 'url("/hero_bg_composite.png")',
          maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)'
        }}
      />

      {/* Mobile Background: Shown on mobile, hidden on lg */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-top no-repeat lg:hidden"
        style={{
          backgroundImage: 'url("/hero_bg_mobile.jpg")',
          maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)'
        }}
      />

      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full h-full flex flex-col justify-end lg:justify-center">
        {/* Authority Badges for Desktop - Hidden on mobile here as they are in the card */}
        <div className="hidden lg:grid grid-cols-2 gap-8 items-center h-full">
          {/* Right Column (Removed Badges) */}
          <div className="relative w-full max-w-lg aspect-auto h-[90vh] flex items-end overflow-visible order-2">
            {/* Badges removed as per user request */}
          </div>

          {/* Left Column: Content (Desktop) */}
          <div className="flex flex-col items-start text-left max-w-2xl w-full order-1">
            {/* Same content as below but clean for desktop */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="inline-flex items-center gap-2 mb-6">
              <span className="h-[2px] w-10 bg-cyan-500" />
              <span className="text-xs font-black uppercase tracking-[0.2em] text-cyan-400">Para empresários que já faturam 50K/mês ou mais</span>
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-6 text-6xl font-black leading-[1.05] tracking-tight text-white uppercase">
              Você não precisa<br />de <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">mais tráfego.</span>
            </motion.h1>
            <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="mb-8 text-2xl font-semibold text-white/90">
              Precisa de <span className="text-white font-black underline decoration-cyan-500 decoration-[4px] underline-offset-[10px]">Estrutura de Intenção.</span>
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="mb-10 text-base leading-relaxed text-blue-100/70 font-medium max-w-lg">
              O sistema que usa posicionamento, automação e dados para transformar marketing em receita previsível — sem depender do talento do vendedor.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }} className="flex items-start gap-8">
              <RippleButton href="https://instagram.com/ucasrosa" className="btn-neon-lg min-w-[300px] justify-center tracking-[0.1em]">AGENDAR DIAGNÓSTICO TÉCNICO</RippleButton>
              <div className="flex flex-col gap-1"><span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">15 minutos</span><span className="text-[11px] font-black text-white/40 uppercase tracking-[0.2em]">5/8 Vagas Preenchidas</span></div>
            </motion.div>
          </div>
        </div>

        {/* Mobile View: Floating Glass Card */}
        <div className="lg:hidden w-full h-full flex flex-col justify-end pt-40 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card-mobile p-6 sm:p-8 rounded-t-[2.5rem] border-t border-x border-cyan-500/20 backdrop-blur-2xl bg-[#020617]/60 shadow-[0_-20px_50px_rgba(0,0,0,0.5)] flex flex-col items-center text-center w-full"
          >
            {/* Small handle indicator for visual cues */}
            <div className="w-12 h-1 bg-white/10 rounded-full mb-8" />

            {/* Mobile Header (Audience) */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mb-6">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-cyan-400/80">
                Para empresários que já faturam 50K/mês ou mais
              </span>
            </motion.div>

            {/* Mobile Title */}
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mb-4 text-[1.8rem] sm:text-[2.2rem] font-black leading-[1.1] text-white uppercase">
              Você não precisa<br />de <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">mais tráfego.</span>
            </motion.h1>

            {/* Mobile Subtitle */}
            <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mb-6 text-base sm:text-lg font-semibold text-white/90">
              Precisa de <span className="text-white font-black underline decoration-cyan-500 decoration-[2px] underline-offset-[6px]">Estrutura de Intenção.</span>
            </motion.h2>

            {/* Mobile Paragraph */}
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="mb-8 text-xs sm:text-sm leading-relaxed text-blue-100/60 font-medium max-w-xs">
              O sistema que transforma marketing em receita previsível — sem depender do talento do vendedor.
            </motion.p>

            {/* Mobile CTA Block */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} className="flex flex-col items-center gap-6 w-full">
              <RippleButton href="https://instagram.com/ucasrosa" className="btn-neon-lg w-full justify-center text-sm py-4 tracking-[0.1em]">
                AGENDAR DIAGNÓSTICO TÉCNICO
              </RippleButton>

              <div className="flex flex-col items-center gap-1">
                <span className="text-[10px] font-bold text-cyan-400 uppercase">15 minutos</span>
                <span className="text-[8px] font-black text-white/30 uppercase tracking-widest">5/8 Vagas Preenchidas</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 lg:left-8 lg:translate-x-0"
        >
          <a
            href="#problema"
            className="flex flex-col items-center lg:items-start gap-2 text-[10px] uppercase tracking-[0.3em] text-cyan-500/50 hover:text-cyan-400 transition-colors"
          >
            <span className="origin-left lg:rotate-0">Role para explorar</span>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
