import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Milestone, Sparkles, TrendingUp, Handshake, Compass } from 'lucide-react';

interface ServiceItem {
  id: string;
  icon: React.ReactNode;
  num: string;
  title: string;
  description: string;
  bullets: string[];
}

export const WhatWeDo: React.FC = () => {
  const services: ServiceItem[] = [
    {
      id: 'gestao',
      icon: <Briefcase className="w-5 h-5 text-white" />,
      num: '01',
      title: 'Gestão de Talentos',
      description: 'Representação exclusiva focada na blindagem de carreira, crescimento reputacional e alinhamento do talento aos círculos mais exclusivos do mercado digital.',
      bullets: [
        'Planejamento de carreira de 12 a 36 meses',
        'Blindagem contratual e termos premium',
        'Gestão de imagem e assessoria de imprensa',
        'Posicionamento de marca pessoal de elite'
      ]
    },
    {
      id: 'parcerias',
      icon: <Handshake className="w-5 h-5 text-white" />,
      num: '02',
      title: 'Parcerias com Marcas',
      description: 'Conexões diretas e orgânicas com marcas de luxo globais, startups de alta tecnologia e grandes conglomerados do varejo nacional e internacional.',
      bullets: [
        'Acesso a campanhas exclusivas closed-loop',
        'Inteligência de posicionamento comercial',
        'Pontes e co-branding com marcas endêmicas',
        'Relatórios de atribuição e performance premium'
      ]
    },
    {
      id: 'crescimento',
      icon: <TrendingUp className="w-5 h-5 text-white" />,
      num: '03',
      title: 'Crescimento Estratégico',
      description: 'Evolução estruturada da sua audiência. Transformação do alcance em ecossistemas resilientes e fontes de receitas paralelas autossustentáveis.',
      bullets: [
        'Desenvolvimento de marcas próprias e propriedade intelectual',
        'Consultoria de infoprodutos, D2C e licenciamentos',
        'Estratégia multimídia avançada (podcast, newsletters)',
        'Análise de dados avançados de métricas de engajamento'
      ]
    },
    {
      id: 'negociacao',
      icon: <Milestone className="w-5 h-5 text-white" />,
      num: '04',
      title: 'Negociação Comercial',
      description: 'Comercialização profissionalizada dos seus ativos de publicidade. Elevamos a barra dos seus valores para refletir o verdadeiro impacto cultural das suas redes.',
      bullets: [
        'Negociação executiva por equipe jurídica dedicada',
        'Aceleração de fees publicitários',
        'Atendimento de e-mails comerciais em tempo integral',
        'Cobrança corporativa automática e assessoria fiscal'
      ]
    }
  ];

  return (
    <section id="servicos" className="relative bg-[#080808] py-24 md:py-36 overflow-hidden border-t border-b border-zinc-900">
      
      {/* Decorative metal lights */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-zinc-900 rounded-full blur-[120px] opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-zinc-900 rounded-full blur-[120px] opacity-20 pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-2xl">
            <p className="text-zinc-500 font-mono text-[10px] tracking-[0.25em] uppercase">
              O QUE FAZEMOS • CAPABILIDADES EXCLUSIVAS
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-white serif">
              Potencializando o topo da cadeia criativa.
            </h2>
          </div>
          <p className="text-xs text-zinc-500 font-sans max-w-sm leading-relaxed lg:mb-1">
            Desenvolvemos soluções sob medida que transformam influência e conteúdo bruto em um ecossistema corporativo estável e valioso. Sem amadorismo.
          </p>
        </div>

        {/* Bento-Inspired Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative card-bg border-silver rounded-3xl p-6 md:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.02)]"
            >
              {/* Horizontal progress gradient header on hover */}
              <div className="absolute top-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              
              <div className="space-y-6">
                {/* Top bar with icon and number */}
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-zinc-950 border border-silver/20 flex items-center justify-center">
                    {service.icon}
                  </div>
                  <span className="serif text-3xl silver-text font-light tracking-tight">{service.num}</span>
                </div>

                {/* Title and description */}
                <div className="space-y-2">
                  <h3 className="text-xl font-light text-white serif tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans font-light">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Bullets lists styled elegantly */}
              <ul className="mt-6 pt-6 border-t border-zinc-900/60 space-y-2">
                {services[idx].bullets.map((bullet, bidx) => (
                  <li key={bidx} className="flex items-start gap-2 text-[11px] text-zinc-500 font-sans leading-normal">
                    <span className="text-[9px] text-[#A1A1AA] mt-1 font-mono">■</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Exclusive Guarantee Statement */}
        <div className="mt-8 card-bg border-silver rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="text-xs font-semibold tracking-widest text-[#CBD5E1] uppercase font-mono">
              COMPROMISSO ABSOLUTO
            </h4>
            <p className="text-[11px] text-zinc-500 leading-relaxed font-sans max-w-4xl">
              Asseguramos confidencialidade financeira radical, segurança jurídica em todas as assinaturas e suporte individualizado contínuo. Sua tranquilidade é o nosso ativo primário para a sua ascensão tranquila.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
