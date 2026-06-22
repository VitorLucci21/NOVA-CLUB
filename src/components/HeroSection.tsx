import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ShieldCheck, Sparkles, Trophy } from 'lucide-react';

interface HeroSectionProps {
  onOpenApply: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenApply }) => {
  // Use the high-quality cinematic photo prepared by the image generation tool
  const heroImageSrc = '/src/assets/images/novaclub_hero_crew_1782086774387.jpg';

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-16">
      {/* Background Cinematic Image with deep absolute-black gradient masks */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImageSrc}
          alt="NOVA CLUB© network of creative digital talents"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center filter grayscale contrast-[1.1] brightness-[0.4] transition-all duration-1000 scale-105 hover:scale-100"
        />
        {/* Absolute black gradient masks to blend cleanly with the background */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/80" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black to-transparent" />
        <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-black/60 to-transparent hidden md:block" />
        <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-black/60 to-transparent hidden md:block" />
      </div>

      {/* Decorative premium light reflections / subtle grain */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Hero Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16 pt-12 pb-24 text-center md:text-left flex flex-col justify-center min-h-[85vh]">
        
        {/* Selection Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 self-center md:self-start px-4.5 py-2.5 rounded-full bg-zinc-950/80 border border-zinc-800 backdrop-blur-md mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
          </span>
          <span className="text-[10px] uppercase tracking-[0.25em] font-mono text-[#CBD5E1] font-semibold">
            Inscrições Abertas • Curadoria 2026
          </span>
        </motion.div>

        {/* Master Heading */}
        <div className="max-w-4xl space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-white leading-[1.08] serif"
          >
            A próxima geração <br className="hidden md:inline" />
            de creators começa aqui.
          </motion.h1>

          {/* Subtitle with high-contrast elegant typography */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg md:text-xl text-zinc-400 font-sans font-normal leading-relaxed max-w-2xl text-zinc-300 md:leading-relaxed"
          >
            A <strong className="text-white font-semibold">NOVA CLUB©</strong> conecta talentos digitais a oportunidades reais de crescimento, representação profissional e parcerias estratégicas com marcas.
          </motion.p>
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4"
        >
          {/* Main call-to-action */}
          <button
            onClick={onOpenApply}
            className="group relative w-full sm:w-auto overflow-hidden bg-white text-black font-sans font-bold text-xs uppercase tracking-[0.18em] px-8 py-5 rounded-full transition-all duration-500 shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(255,255,255,0.25)] hover:scale-[1.03] cursor-pointer"
          >
            <span className="absolute inset-0 bg-neutral-100 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
            <span className="relative flex items-center justify-center gap-2">
              Apply For Representation 
              <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </span>
          </button>

          {/* Discover network secondary link */}
          <a
            href="#sobre"
            className="group w-full sm:w-auto text-zinc-400 hover:text-white font-sans text-xs uppercase tracking-[0.18em] px-8 py-5 border border-zinc-900 hover:border-zinc-700 bg-black/40 backdrop-blur-sm rounded-full transition-all duration-300 text-center"
          >
            Conhecer a Rede
          </a>
        </motion.div>

        {/* Bottom Metadata Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="mt-auto pt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl border-t border-zinc-900 border-dashed"
        >
          <div className="space-y-1">
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Curadorias</p>
            <p className="text-sm text-zinc-300 font-sans font-medium">100% Exclusivas</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Orientação</p>
            <p className="text-sm text-zinc-300 font-sans font-medium">Boutique de Carreira</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Parceiros</p>
            <p className="text-sm text-zinc-300 font-sans font-medium">Marcas Globais</p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Foco</p>
            <p className="text-sm text-zinc-300 font-sans font-medium">Audiência como Ativo</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
