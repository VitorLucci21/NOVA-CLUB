import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Compass, Focus, Globe, Layers } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const portraitImageSrc = '/src/assets/images/novaclub_creator_portrait_1782086800391.jpg';

  return (
    <section id="sobre" className="relative bg-black py-24 md:py-36 overflow-hidden">
      {/* Decorative metal background grids */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Text Content - spans 7 columns on large screens */}
          <div className="lg:col-span-7 space-y-8 md:pr-8">
            <div className="space-y-4">
              <p className="text-zinc-500 font-mono text-[10px] tracking-[0.25em] uppercase">
                QUEM SOMOS • A NOVA CLUB FILOSOFIA
              </p>
              
              <motion.h2 
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8 }}
                className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight text-white leading-tight serif"
              >
                Não somos apenas <br />
                uma agência.
              </motion.h2>
            </div>

            {/* Giant premium introduction statement */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-lg sm:text-xl text-zinc-300 font-light leading-relaxed border-l-2 border-white/20 pl-6 my-6 italic serif"
            >
              Somos uma rede de talentos construída para creators que desejam transformar influência em carreira e audiência em negócio.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-zinc-400 text-sm leading-relaxed max-w-xl font-sans"
            >
              Na <strong className="text-white font-medium">NOVA CLUB©</strong>, rejeitamos os formatos ultrapassados de agenciamento de marketing tradicional. Operamos sob um modelo híbrido de ecossistema fechado, unindo gestão executiva altamente personalizada, inteligência comercial de marcas globais e uma irmandade fechada de criadores com mentalidade de negócios de alto escalão.
            </motion.p>

            {/* Grid of 4 brand pillars / pillars of a Private Club */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-zinc-900 border-dashed">
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-white">
                  <span className="p-1 px-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300">01</span>
                  <h4 className="text-sm font-semibold tracking-wider font-sans uppercase">Curadoria Seletiva</h4>
                </div>
                <p className="text-xs text-zinc-500 leading-relaxed font-sans pl-8">
                  Nossa comunidade é protegida e restrita. Recrutamos apenas personalidades originais com ambição de liderança intelectual de mercado.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-3 text-white">
                  <span className="p-1 px-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300">02</span>
                  <h4 className="text-sm font-semibold tracking-wider font-sans uppercase">Acesso Global</h4>
                </div>
                <p className="text-xs text-zinc-500 leading-relaxed font-sans pl-8">
                  Integração direta com marcas multinacionais e tomadores de decisão em campanhas publicitárias exclusivas e novos empreendimentos.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-3 text-white">
                  <span className="p-1 px-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300">03</span>
                  <h4 className="text-sm font-semibold tracking-wider font-sans uppercase">Visão a Longo Prazo</h4>
                </div>
                <p className="text-xs text-zinc-500 leading-relaxed font-sans pl-8">
                  Auxílio absoluto em propriedade de produtos, startups lideradas por creators, estratégias fiscais corporativas e blindagem patrimonial.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-3 text-white">
                  <span className="p-1 px-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300">04</span>
                  <h4 className="text-sm font-semibold tracking-wider font-sans uppercase">Presença Off-line</h4>
                </div>
                <p className="text-xs text-zinc-500 leading-relaxed font-sans pl-8">
                  Inspirados no Soho House e Offline Club, criamos jantares privativos, encontros físicos exclusivos e masterclasses secretos de networking corporativo.
                </p>
              </div>
            </div>

          </div>

          {/* Portrait Image - spans 5 columns on large screens */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8 }}
              className="relative rounded-3xl overflow-hidden border border-zinc-800 aspect-[3/4] bg-neutral-900 shadow-2xl group"
            >
              {/* Image with referrerPolicy="no-referrer" */}
              <img
                src={portraitImageSrc}
                alt="Editorial photography representing the exclusive digital standard of NOVA CLUB© creators"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter grayscale contrast-125 brightness-[0.75] transition-all duration-700 group-hover:scale-102 group-hover:brightness-[0.9]"
              />

              {/* Ambient glassmorphism caption card and subtle gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-black/85 border border-zinc-800 backdrop-blur-md">
                <p className="text-[10px] font-mono tracking-widest text-[#94A3B8] uppercase">REDE DE TALENTOS EXCLUSIVA</p>
                <p className="text-xs text-zinc-300 leading-relaxed mt-1.5 font-sans">
                  "O futuro da representação não está no número de pessoas na lista, mas no nível cultural, intelectual e estratégico de cada um."
                </p>
                <div className="mt-3.5 flex items-center gap-2 border-t border-zinc-800 pt-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">
                    RESTRITO AOS SELECIONADOS • ©
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
