import React from 'react';
import { FullLogo, LogoIcon } from './Logo';
import { ArrowUp, Instagram, Linkedin, Globe, Shield, Scale, HelpCircle } from 'lucide-react';

interface FooterProps {
  onOpenApply: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenApply }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-black pt-24 pb-12 overflow-hidden border-t border-zinc-900">
      
      {/* Background radial reflections */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[550px] h-[350px] bg-zinc-900/40 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16 space-y-16">
        
        {/* ========================================================================= */}
        {/* SECTION 7: CTA FINAL - "Faça sua aplicação"                           */}
        {/* ========================================================================= */}
        <div className="relative rounded-3xl card-bg border-silver p-8 md:p-14 text-center overflow-hidden max-w-4xl mx-auto shadow-2xl">
          <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-zinc-800 rounded-full blur-[100px] opacity-15" />

          <div className="max-w-2xl mx-auto space-y-8">
            <div className="space-y-4">
              <p className="text-zinc-500 font-mono text-[10px] tracking-[0.3em] uppercase">CURADORIA SELETIVA DE MEMBROS</p>
              <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-white serif uppercase">
                Faça sua aplicação
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 font-sans leading-relaxed font-light max-w-lg mx-auto">
                As portas do nosso ecossistema estão abertas temporariamente para novos talentos excepcionais. Envie seus canais de atuação para consideração do comitê executivo da <strong className="text-white font-medium">NOVA CLUB©</strong>.
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenApply}
                className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white hover:bg-neutral-200 text-black font-sans font-bold text-xs uppercase tracking-[0.18em] px-10 py-5 rounded-full transition-all duration-300 shadow-xl shadow-white/5 cursor-pointer transform hover:scale-[1.02]"
              >
                Apply For Representation
                <span className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
              </button>
            </div>

            <p className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
              Nenhuma taxa ou custo associado à submissão preliminar • ©
            </p>
          </div>
        </div>


        {/* ========================================================================= */}
        {/* FOOTER DIRECTORY & SITEMAP                                                */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pt-8 border-t border-zinc-900">
          
          {/* Logo & Manifesto Column */}
          <div className="md:col-span-4 space-y-6 text-left">
            <FullLogo size={44} variant="white" />
            
            <p className="text-xs text-zinc-500 font-sans leading-relaxed font-light max-w-xs">
              A <strong className="text-zinc-300 font-medium">NOVA CLUB©</strong> é uma rede premium de gerenciamento executivo e fomento de negócios para creators de alto impacto global, pautada sob discrição extraordinária.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-zinc-950 border border-zinc-800 hover:border-white hover:text-white text-zinc-400 flex items-center justify-center transition-colors"
                aria-label="Instagram NOVA CLUB©"
              >
                <Instagram size={14} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-zinc-950 border border-zinc-800 hover:border-white hover:text-white text-zinc-400 flex items-center justify-center transition-colors"
                aria-label="LinkedIn NOVA CLUB©"
              >
                <Linkedin size={14} />
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-zinc-950 border border-zinc-800 hover:border-white hover:text-white text-zinc-400 flex items-center justify-center transition-colors"
                aria-label="Website NOVA CLUB©"
              >
                <Globe size={14} />
              </a>
            </div>
          </div>

          {/* Links Column 1: Navigate */}
          <div className="md:col-span-2 space-y-4">
            <h5 className="text-[10px] font-bold tracking-widest text-[#94A3B8] font-mono uppercase">CONECTAR</h5>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#home" className="text-zinc-400 hover:text-white transition-colors">Início</a>
              </li>
              <li>
                <a href="#sobre" className="text-zinc-400 hover:text-white transition-colors">A Rede</a>
              </li>
              <li>
                <a href="#servicos" className="text-zinc-400 hover:text-white transition-colors">Pillars</a>
              </li>
              <li>
                <a href="#talentos" className="text-zinc-400 hover:text-white transition-colors">Niches</a>
              </li>
              <li>
                <a href="#manifesto" className="text-zinc-400 hover:text-white transition-colors">Manifesto</a>
              </li>
            </ul>
          </div>

          {/* Links Column 2: Legal and standards */}
          <div className="md:col-span-3 space-y-4">
            <h5 className="text-[10px] font-bold tracking-widest text-[#94A3B8] font-mono uppercase">POLÍTICAS PRIVADAS</h5>
            <div className="space-y-4 text-xs text-zinc-400">
              <div className="flex items-start gap-2">
                <Shield size={14} className="text-zinc-650 shrink-0 mt-0.5" />
                <span className="text-[11px] leading-relaxed font-sans font-light">
                  <strong className="text-zinc-300">Confidencialidade Estrita:</strong> Dados de audiência, taxas de negociação e contratos de representação da <strong className="text-white">NOVA CLUB©</strong> são criptografados.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Scale size={14} className="text-zinc-650 shrink-0 mt-0.5" />
                <span className="text-[11px] leading-relaxed font-sans font-light">
                  <strong className="text-zinc-300">Auditoria Legal:</strong> Nossos termos operam sob escopo jurídico preventivo internacional.
                </span>
              </div>
            </div>
          </div>

          {/* Column 3: Scroll to Top / Quick action */}
          <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 md:gap-2 text-[10px] uppercase font-mono text-zinc-500 hover:text-white group border border-zinc-900 hover:border-zinc-700 py-2.5 px-4 rounded-xl transition-all"
            >
              Back to Top
              <ArrowUp size={12} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
            
            <div className="text-left md:text-right pt-6 md:pt-0 space-y-1">
              <span className="inline-block px-2 py-0.5 rounded text-[8px] tracking-wider font-mono bg-zinc-900 border border-zinc-850 text-emerald-400 uppercase">
                SERVER OPERATIONAL
              </span>
              <p className="text-[10px] text-zinc-600 font-mono">UTC TIME CONTROLLED</p>
            </div>
          </div>

        </div>


        {/* ========================================================================= */}
        {/* BOTTOM METADATA BAR                                                       */}
        {/* ========================================================================= */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-10 border-t border-zinc-900 text-[11px] text-zinc-600 font-mono">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} NOVA CLUB©. TODOS OS DIREITOS RESERVADOS.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-zinc-300 transition-colors">TERMOS DE USO</a>
            <span className="text-zinc-800">•</span>
            <a href="#" className="hover:text-zinc-300 transition-colors">POLÍTICA DE PRIVACIDADE</a>
            <span className="text-zinc-800">•</span>
            <a href="#" className="hover:text-zinc-300 transition-colors">MEMBERS©</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
