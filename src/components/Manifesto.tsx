import React from 'react';
import { motion } from 'motion/react';
import { LogoIcon } from './Logo';

export const Manifesto: React.FC = () => {
  return (
    <section id="manifesto" className="relative bg-black py-28 md:py-40 overflow-hidden flex items-center justify-center">
      
      {/* Extreme ambient backlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-zinc-900 rounded-full blur-[180px] opacity-35 pointer-events-none" />

      {/* Elegant minimalist grid corners (Swiss Modernist style) */}
      <div className="absolute top-12 left-12 w-6 h-[1px] bg-zinc-800" />
      <div className="absolute top-12 left-12 h-6 w-[1px] bg-zinc-800" />
      <div className="absolute top-12 right-12 w-6 h-[1px] bg-zinc-800" />
      <div className="absolute top-12 right-12 h-6 w-[1px] bg-zinc-800" />
      <div className="absolute bottom-12 left-12 w-6 h-[1px] bg-zinc-800" />
      <div className="absolute bottom-12 left-12 h-6 w-[1px] bg-zinc-800" />
      <div className="absolute bottom-12 right-12 w-6 h-[1px] bg-zinc-800" />
      <div className="absolute bottom-12 right-12 h-6 w-[1px] bg-zinc-800" />

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 md:px-12 text-center space-y-12">
        
        {/* Editorial Sub-tag */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center shadow-xl">
            <span className="serif text-xs font-light tracking-widest text-white">NC</span>
          </div>
          <span className="text-[10px] font-mono tracking-[0.4em] text-[#CBD5E1] uppercase">
            O NOSSO MANIFESTO • EXCLUSIVO NOVA CLUB©
          </span>
        </motion.div>

        {/* Big Bold Typographic Spread */}
        <div className="space-y-6">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-white leading-tight uppercase serif"
          >
            The Next Generation <br />
            of Creators
          </motion.h2>
          
          {/* Subtle metal divider */}
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent mx-auto" />
        </div>

        {/* Master Statement text with outstanding magazine aesthetic */}
        <div className="max-w-3xl mx-auto space-y-8">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-2xl sm:text-3xl md:text-4xl font-light tracking-wide text-zinc-200 leading-relaxed italic serif"
          >
            "Não seguimos tendências. <br />
            Identificamos quem vai criá-las."
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-xs md:text-sm text-zinc-500 max-w-xl mx-auto leading-relaxed font-sans"
          >
            Na era do ruído absoluto e dos algoritmos voláteis, a relevância autêntica tornou-se o ativo mais escasso e valioso do planeta. A <strong className="text-white font-medium">NOVA CLUB©</strong> foi criada para dar suporte, infraestrutura e poder de negociação de alta escala àqueles que pautam a cultura. Nós não buscamos o ordinário. Almejamos o extraordinário.
          </motion.p>
        </div>

        {/* Graphic minimalist signature */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="pt-8 flex flex-col items-center justify-center space-y-1"
        >
          <span className="text-[9px] font-mono tracking-widest text-[#94A3B8] uppercase">COPROPRIEDADE DE MARCA • EST. 2026</span>
          <span className="text-[10px] font-sans font-semibold text-white tracking-widest uppercase">NOVA CLUB© NETWORK</span>
        </motion.div>

      </div>
    </section>
  );
};
