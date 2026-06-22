import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Compass, Heart, Dumbbell, Coffee, Laptop, Shirt, Droplet, LineChart, Landmark, MapPin, Film, ArrowRight } from 'lucide-react';

interface CategoryNiche {
  id: string;
  name: string;
  icon: React.ReactNode;
  concept: string;
  description: string;
  idealChannel: string;
}

export const WhoWeAreLookingFor: React.FC = () => {
  const [activeNiche, setActiveNiche] = useState<string>('lifestyle');

  const niches: CategoryNiche[] = [
    {
      id: 'lifestyle',
      name: 'Lifestyle',
      icon: <Compass className="w-4 h-4" />,
      concept: 'Estética Cotidiana',
      description: 'Criadores que documentam o dia a dia sob uma ótica aspiracional, inspirando escolhas de alto nível em decoração, design e design de vida.',
      idealChannel: 'Instagram / YouTube / TikTok'
    },
    {
      id: 'fitness',
      name: 'Fitness',
      icon: <Dumbbell className="w-4 h-4" />,
      concept: 'Alta Performance',
      description: 'Atletas e criadores que encaram a saúde de maneira integrada, incentivando consistência mental, nutrição refinada e longevidade corporal.',
      idealChannel: 'TikTok / Instagram Reels'
    },
    {
      id: 'gastronomia',
      name: 'Gastronomia',
      icon: <Coffee className="w-4 h-4" />,
      concept: 'Arte Culinária',
      description: 'Curadores gastronômicos, chefs digitais ou críticos de restaurantes capazes de evocar desejos e transbordar cultura através do prato.',
      idealChannel: 'YouTube / Instagram Reels'
    },
    {
      id: 'tecnologia',
      name: 'Tecnologia',
      icon: <Laptop className="w-4 h-4" />,
      concept: 'Futuro Tecnológico',
      description: 'Mentes analíticas explicando inteligência artificial, gadgets de ponta e novas lógicas de mercado com didática cirúrgica.',
      idealChannel: 'YouTube Shorts / TikTok / X'
    },
    {
      id: 'moda',
      name: 'Moda',
      icon: <Shirt className="w-4 h-4" />,
      concept: 'Identidade Visual',
      description: 'Criativos de alfaiataria, streetwear moderno e alta-costura que estabelecem o ritmo das novas macrotendências estéticas mundiais.',
      idealChannel: 'Instagram / Pinterest'
    },
    {
      id: 'beleza',
      name: 'Beleza',
      icon: <Droplet className="w-4 h-4" />,
      concept: 'Compostura Estética',
      description: 'Artistas de maquiagem, skincare avançado e cuidados de bem-estar focados em autoexpressão refinada e curadoria de alta qualidade.',
      idealChannel: 'TikTok / Instagram'
    },
    {
      id: 'negocios',
      name: 'Negócios',
      icon: <LineChart className="w-4 h-4" />,
      concept: 'Intelecto Comercial',
      description: 'Empreendedores, executivos e analistas de mercado que destrincham estratégias corporativas, IPOs e modelagem de negócios práticos.',
      idealChannel: 'LinkedIn / YouTube / Podcasting'
    },
    {
      id: 'financas',
      name: 'Finanças',
      icon: <Landmark className="w-4 h-4" />,
      concept: 'Liberdade Estruturada',
      description: 'Especialistas focados em alocação inteligente de ativos, proteção patrimonial e diversificação global de maneira elegante.',
      idealChannel: 'YouTube / Instagram'
    },
    {
      id: 'viagens',
      name: 'Viagens',
      icon: <MapPin className="w-4 h-4" />,
      concept: 'Exploração do Mundo',
      description: 'Nômades digitais de luxo desbravando hotéis design, destinos ocultos e experiências culturais singulares mundo afora.',
      idealChannel: 'YouTube / Reels / Blogs de Elite'
    },
    {
      id: 'entretenimento',
      name: 'Entretenimento',
      icon: <Film className="w-4 h-4" />,
      concept: 'Cultura Popular',
      description: 'Roteiristas, comediantes refinados e contadores de histórias que redefinem o timing do riso e da conexão humana na internet.',
      idealChannel: 'TikTok / YouTube Shorts'
    }
  ];

  const activeData = niches.find(n => n.id === activeNiche) || niches[0];

  return (
    <section id="talentos" className="relative bg-black py-24 md:py-36 overflow-hidden">
      
      {/* Decorative vertical background bars inspired by Swiss Modernism */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-zinc-900 border-dashed" />
      
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        
        {/* Section Title */}
        <div className="space-y-4 max-w-3xl mb-16">
          <p className="text-zinc-500 font-mono text-[10px] tracking-[0.25em] uppercase">
            QUEM PROCURAMOS • PADRÃO DE SELEÇÃO
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-white serif mr-4 leading-tight">
            Curadoria restrita a dez verticais estratégicas.
          </h2>
          <p className="text-zinc-400 font-sans text-sm font-light max-w-xl">
            Procuramos líderes estéticos e criativos. Se o seu trabalho se enquadra em um destes ecossistemas, suas redes atendem à nossa seleção preliminar.
          </p>
        </div>

        {/* Categories Panel Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Side: Typographic vertical selection grid (Spans 6 columns) */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-2">
            {niches.map((niche) => {
              const isActive = niche.id === activeNiche;
              return (
                <button
                  key={niche.id}
                  onClick={() => setActiveNiche(niche.id)}
                  className={`w-full text-left py-3.5 px-6 rounded-2xl flex items-center justify-between border transition-all duration-300 pointer-events-auto cursor-pointer ${
                    isActive 
                      ? 'bg-white text-black border-white shadow-xl translate-x-1.5' 
                      : 'bg-[#080808]/50 text-zinc-400 border-zinc-900/40 hover:border-zinc-800 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-colors ${
                      isActive ? 'bg-zinc-100 border-neutral-300 text-black' : 'bg-zinc-950 border-zinc-900 text-zinc-505'
                    }`}>
                      {niche.icon}
                    </span>
                    <span className="font-sans font-medium text-sm md:text-base tracking-wide uppercase">
                      {niche.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] uppercase tracking-wider font-mono ${isActive ? 'text-zinc-500' : 'text-zinc-650'}`}>
                      {niche.concept}
                    </span>
                    <ArrowRight size={14} className={`transition-transform duration-300 ${isActive ? 'translate-x-0.5' : '-translate-x-1 opacity-0'}`} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Side: Cinematic Concept display card (Spans 6 columns) */}
          <div className="lg:col-span-6 flex flex-col justify-between card-bg border-silver rounded-3xl p-8 md:p-12 relative min-h-[400px] md:min-h-auto overflow-hidden">
            
            {/* Ambient metallic sheen */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-zinc-850 rounded-full blur-[100px] opacity-20 pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeData.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5 }}
                className="space-y-8 h-full flex flex-col justify-between"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-zinc-900/60 pb-5">
                    <span className="text-[10px] font-mono tracking-[0.3em] text-[#CBD5E1] uppercase">NICHES RECRUITMENT</span>
                    <span className="text-xs font-mono text-zinc-600 font-semibold uppercase">01 / CATEGORY DIRECTIVE</span>
                  </div>

                  <div className="space-y-3">
                    <p className="text-[11px] font-mono tracking-widest text-[#94A3B8] uppercase">{activeData.concept}</p>
                    <h3 className="text-3xl md:text-4xl font-light tracking-tight text-white serif leading-none uppercase">
                      {activeData.name}
                    </h3>
                  </div>

                  <p className="text-sm md:text-base text-zinc-400 leading-relaxed font-sans font-light">
                    {activeData.description}
                  </p>
                </div>

                <div className="pt-8 border-t border-zinc-900/60 space-y-4">
                  <div>
                    <h5 className="text-[10px] font-mono text-zinc-550 uppercase tracking-widest">Plataformas Recomendadas</h5>
                    <p className="text-xs text-zinc-300 font-medium font-sans mt-1">{activeData.idealChannel}</p>
                  </div>

                  <div className="bg-[#0c0c0c] border border-silver/10 rounded-2xl p-4 flex items-center justify-between">
                    <div>
                      <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Padrão de Seleção do Painel</p>
                      <h6 className="text-xs font-sans text-white font-semibold mt-0.5">Alto Engajamento & Identidade Própria</h6>
                    </div>
                    <div className="flex items-center gap-1 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
                      <span className="w-1 h-1 rounded-full bg-white" />
                      <span className="text-[8px] font-mono text-white/90">Curated©</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
};
