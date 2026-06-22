import React from 'react';
import { motion } from 'motion/react';
import { FileText, Eye, Mail, Key } from 'lucide-react';

interface Step {
  num: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
}

export const HowItWorks: React.FC = () => {
  const steps: Step[] = [
    {
      num: '01',
      icon: <FileText className="w-5 h-5 text-white" />,
      title: 'Aplicação',
      subtitle: 'Envio Confidencial de Dados',
      description: 'O creator inicia o processo oficial de candidatura enviando suas métricas preliminares, canais digitais ativos e seu manifesto artístico individual pelo nosso portal seguro.'
    },
    {
      num: '02',
      icon: <Eye className="w-5 h-5 text-white" />,
      title: 'Avaliação',
      subtitle: 'Crivo Avançado do Comitê',
      description: 'Nossa equipe de business intelligence e agentes executivos avaliam a demografia da audiência, consistência estética, fit cultural e potencial comercial com marcas globais.'
    },
    {
      num: '03',
      icon: <Mail className="w-5 h-5 text-white" />,
      title: 'Contato',
      subtitle: 'Alinhamento Direto & Reservado',
      description: 'Candidatos pré-aprovados recebem um convite privado e confidencial de auditoria para um jantar ou chamada fechada de briefing estético.'
    },
    {
      num: '04',
      icon: <Key className="w-5 h-5 text-white" />,
      title: 'Representação',
      subtitle: 'Assinatura & Entrada no Hub',
      description: 'Com o contrato exclusivo assinado, seu ecossistema digital é profissionalizado. Você passa a contar com suporte jurídico integral e agenciamento ativo.'
    }
  ];

  return (
    <section id="processo" className="relative bg-[#080808] py-24 md:py-36 overflow-hidden border-t border-b border-zinc-900">
      
      {/* Decorative center grid lines */}
      <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-zinc-950/50 hidden lg:block" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <p className="text-zinc-500 font-mono text-[10px] tracking-[0.25em] uppercase">
            COMO FUNCIONA • JORNADA DO CREATOR
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-tight text-white serif uppercase">
            A trilha para a elite digital.
          </h2>
          <p className="text-zinc-400 font-sans text-sm font-light max-w-xl mx-auto">
            Nosso funil de agenciamento é altamente analítico. Conheça as quatro etapas de integração operacional da NOVA CLUB©.
          </p>
        </div>

        {/* Steps Grid / Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="relative card-bg rounded-3xl p-6.5 border-silver flex flex-col justify-between group hover:border-white transition-colors duration-500 min-h-[300px]"
            >
              {/* Corner silver light glow effect on hover */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-zinc-900 rounded-full blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none" />

              <div className="space-y-6">
                
                {/* Step Top badge with icon & number */}
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-zinc-950 border border-silver/20 group-hover:border-white flex items-center justify-center transition-colors">
                    {step.icon}
                  </div>
                  <span className="serif text-4xl font-light tracking-tight silver-text group-hover:text-white transition-colors">
                    {step.num}
                  </span>
                </div>

                {/* Step content */}
                <div className="space-y-1.5">
                  <h3 className="text-lg font-light text-white serif tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-[10px] uppercase font-mono tracking-wider text-[#94A3B8] font-semibold">
                    {step.subtitle}
                  </p>
                </div>

                <p className="text-xs text-zinc-400 font-sans leading-relaxed font-light">
                  {step.description}
                </p>

              </div>

              {/* Step indicator pipeline connecting lines on large screen */}
              {idx < 3 && (
                <div className="hidden lg:block absolute top-[28px] left-[105%] w-[33%] h-[1px] bg-gradient-to-r from-white/10 to-transparent z-0 pointer-events-none" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Process Footer Callout */}
        <div className="mt-16 bg-[#0c0c0c] border border-zinc-900/80 rounded-3xl p-6 md:p-8 max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-sm font-semibold tracking-wide text-white uppercase">Pronto para dar o primeiro passo?</h4>
            <p className="text-xs text-zinc-500 leading-normal max-w-md">Nossos curadores avaliam candidaturas ativamente em até 48 horas úteis após a submissão.</p>
          </div>
          <a
            href="#home"
            className="text-[10px] font-semibold text-black bg-white hover:bg-neutral-200 uppercase tracking-widest px-6 py-3.5 rounded-full transition-all text-center shrink-0"
          >
            Começar Aplicação
          </a>
        </div>

      </div>
    </section>
  );
};
