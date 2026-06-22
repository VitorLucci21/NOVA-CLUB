import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, ArrowRight, ArrowLeft, Send, Sparkles, Instagram, Youtube, User, Mail, Phone, Video } from 'lucide-react';
import { LogoIcon } from './Logo';

interface ApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CATEGORIES = [
  'Lifestyle', 'Fitness', 'Gastronomia', 'Tecnologia',
  'Moda', 'Beleza', 'Negócios', 'Finanças', 'Viagens', 'Entretenimento'
];

export const ApplicationModal: React.FC<ApplicationModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    primaryNiche: 'Lifestyle',
    instagram: '',
    tiktok: '',
    youtube: '',
    about: '',
    focusGoals: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Validate fields for each step
  const isStepValid = () => {
    if (step === 1) {
      return formData.fullName.trim() !== '' && 
             formData.email.trim() !== '' && 
             formData.phone.trim() !== '';
    }
    if (step === 2) {
      return formData.instagram.trim() !== '' || 
             formData.tiktok.trim() !== '' || 
             formData.youtube.trim() !== '';
    }
    if (step === 3) {
      return formData.about.trim().length > 10;
    }
    return true;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => {
    if (isStepValid()) setStep(prev => prev + 1);
  };

  const prevStep = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isStepValid()) return;
    
    setIsSubmitting(true);
    // Simulate luxury-grade processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const resetForm = () => {
    setStep(1);
    setIsSuccess(false);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      primaryNiche: 'Lifestyle',
      instagram: '',
      tiktok: '',
      youtube: '',
      about: '',
      focusGoals: ''
    });
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-[#080808] border border-silver/20 rounded-3xl overflow-hidden shadow-2xl z-10"
        >
          {/* Subtle noise grid or ambient light accent */}
          <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-slate-400 to-transparent opacity-40" />
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-zinc-800 rounded-full blur-[120px] opacity-20 pointer-events-none" />

          {/* Header */}
          <div className="flex items-center justify-between p-6 md:p-8 border-b border-zinc-900">
            <div className="flex items-center gap-3.5">
              <div className="w-8 h-8 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-center">
                <span className="serif text-[10px] font-medium tracking-wider text-white">NC</span>
              </div>
              <div>
                <h3 className="text-sm font-semibold tracking-widest text-[#E2E8F0]">NOVA CLUB©</h3>
                <p className="text-[10px] uppercase text-zinc-500 tracking-wider">MEMBER SELECTION PROCESS</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-full transition-all duration-300"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>

          {/* Form / Success Content */}
          <div className="p-6 md:p-8 max-h-[75vh] overflow-y-auto custom-scrollbar-minimal">
            {!isSuccess ? (
              <form onSubmit={handleSubmit}>
                {/* Step indicator */}
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3].map((num) => (
                      <div
                        key={num}
                        className={`h-1 rounded-full transition-all duration-500 ${
                          step >= num ? 'w-10 bg-white' : 'w-4 bg-zinc-800'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-zinc-500 font-mono tracking-wider">
                    FASE 0{step} / 03
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="space-y-5"
                    >
                      <div>
                        <h2 className="text-xl font-light tracking-tight text-white mb-1.5 serif">Informações Básicas</h2>
                        <p className="text-xs text-zinc-400">Queremos conhecer o talento por trás do conteúdo. Preencha seus dados de contato direto.</p>
                      </div>

                      <div className="space-y-4 pt-2">
                        {/* Full Name */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-medium tracking-wide text-zinc-300 uppercase block">Nome Completo</label>
                          <div className="relative">
                            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500">
                              <User size={16} />
                            </span>
                            <input
                              type="text"
                              name="fullName"
                              value={formData.fullName}
                              onChange={handleInputChange}
                              placeholder="Seu nome artístico ou oficial"
                              className="w-full bg-[#121212] border border-zinc-800 text-white rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-zinc-500 transition-all placeholder:text-zinc-600 font-sans"
                              required
                            />
                          </div>
                        </div>

                        {/* Email */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-medium tracking-wide text-zinc-300 uppercase block">E-mail Corporativo</label>
                          <div className="relative">
                            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500">
                              <Mail size={16} />
                            </span>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              placeholder="seu@contato.com"
                              className="w-full bg-[#121212] border border-zinc-800 text-white rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-zinc-500 transition-all placeholder:text-zinc-600 font-sans"
                              required
                            />
                          </div>
                        </div>

                        {/* Phone */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-medium tracking-wide text-zinc-300 uppercase block">Telefone / WhatsApp</label>
                          <div className="relative">
                            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500">
                              <Phone size={16} />
                            </span>
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleInputChange}
                              placeholder="+55 (11) 99999-9999"
                              className="w-full bg-[#121212] border border-zinc-800 text-white rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-zinc-500 transition-all placeholder:text-zinc-600 font-sans"
                              required
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="space-y-5"
                    >
                      <div>
                        <h2 className="text-xl font-light tracking-tight text-white mb-1.5 serif">Nicho e Atuação Digital</h2>
                        <p className="text-xs text-zinc-400">Defina o foco do seu conteúdo e forneça pelo menos uma rede social para análise imediata.</p>
                      </div>

                      <div className="space-y-4 pt-2">
                        {/* Primary Niche Selection */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-medium tracking-wide text-zinc-300 uppercase block">Nicho Primário</label>
                          <select
                            name="primaryNiche"
                            value={formData.primaryNiche}
                            onChange={handleInputChange}
                            className="w-full bg-[#121212] border border-zinc-800 text-white rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-zinc-500 transition-all font-sans cursor-pointer"
                          >
                            {CATEGORIES.map(category => (
                              <option key={category} value={category} className="bg-neutral-900">
                                {category}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Social handles */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-xs font-medium tracking-wide text-zinc-400 block">Instagram</label>
                            <div className="relative">
                              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500">
                                <Instagram size={16} />
                              </span>
                              <input
                                type="text"
                                name="instagram"
                                value={formData.instagram}
                                onChange={handleInputChange}
                                placeholder="@username"
                                className="w-full bg-[#121212] border border-zinc-800 text-white rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-zinc-500 transition-all placeholder:text-zinc-600"
                              />
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-xs font-medium tracking-wide text-zinc-400 block">TikTok</label>
                            <div className="relative">
                              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500">
                                <Video size={16} />
                              </span>
                              <input
                                type="text"
                                name="tiktok"
                                value={formData.tiktok}
                                onChange={handleInputChange}
                                placeholder="@username"
                                className="w-full bg-[#121212] border border-zinc-800 text-white rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-zinc-500 transition-all placeholder:text-zinc-600"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-medium tracking-wide text-zinc-400 block">YouTube (Canal)</label>
                          <div className="relative">
                            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500">
                              <Youtube size={16} />
                            </span>
                            <input
                              type="text"
                              name="youtube"
                              value={formData.youtube}
                              onChange={handleInputChange}
                              placeholder="Nome do Canal ou Link"
                              className="w-full bg-[#121212] border border-zinc-800 text-white rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-zinc-500 transition-all placeholder:text-zinc-600"
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="space-y-5"
                    >
                      <div>
                        <h2 className="text-xl font-light tracking-tight text-white mb-1.5 serif">Seu Manifesto Individual</h2>
                        <p className="text-xs text-zinc-400">Conte-nos sobre seu potencial e ambição profissional. Por que você merece fazer parte da elite da NOVA CLUB©?</p>
                      </div>

                      <div className="space-y-4 pt-2">
                        {/* Path / Pitch */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-medium tracking-wide text-zinc-300 uppercase block">Sua Trajetória (Mínimo 10 caracteres)</label>
                          <textarea
                            name="about"
                            value={formData.about}
                            onChange={handleInputChange}
                            rows={4}
                            placeholder="Descreva sua jornada criativa, o que o inspira e como você enxerga a evolução do seu canal para um negócio de grande escala..."
                            className="w-full bg-[#121212] border border-zinc-800 text-white rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-zinc-500 transition-all placeholder:text-zinc-650 resize-none font-sans"
                            required
                          />
                        </div>

                        {/* Objectives */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-medium tracking-wide text-zinc-400 block">Qual seu principal objetivo com a gestão de talentos?</label>
                          <input
                            type="text"
                            name="focusGoals"
                            value={formData.focusGoals}
                            onChange={handleInputChange}
                            placeholder="Ex: Parcerias globais, licenciamento de produtos, internacionalização..."
                            className="w-full bg-[#121212] border border-zinc-800 text-white rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-zinc-500 transition-all placeholder:text-zinc-600"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Footer Controls */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-zinc-900">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-zinc-400 hover:text-white px-2 py-1 transition-all"
                    >
                      <ArrowLeft size={14} /> Voltar
                    </button>
                  ) : (
                    <div />
                  )}

                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      disabled={!isStepValid()}
                      className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-5 py-3.5 rounded-xl transition-all ${
                        isStepValid()
                          ? 'bg-white text-black hover:bg-neutral-200 cursor-pointer shadow-lg shadow-white/5'
                          : 'bg-zinc-900 text-zinc-600 cursor-not-allowed'
                      }`}
                    >
                      Avançar <ArrowRight size={14} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting || !isStepValid()}
                      className={`flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-6 py-4 rounded-xl transition-all ${
                        isStepValid()
                          ? 'bg-gradient-to-r from-slate-200 via-white to-slate-200 text-black cursor-pointer shadow-xl shadow-white/5 hover:scale-[1.02]'
                          : 'bg-zinc-805 text-zinc-650 cursor-not-allowed'
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                          Submetendo Candidatura...
                        </>
                      ) : (
                        <>
                          Enviar Aplicação <Send size={14} />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </form>
            ) : (
              /* Success Screen */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 px-4 space-y-6"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white text-black mb-2 shadow-2xl relative">
                  <Check size={32} strokeWidth={2.5} />
                  <span className="absolute -top-1 -right-1 flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-white/20"></span>
                  </span>
                </div>

                <div className="space-y-2">
                  <h2 className="text-2xl font-light tracking-tight text-white serif">
                    Candidatura Enviada com Sucesso
                  </h2>
                  <p className="text-xs tracking-widest text-[#94A3B8] font-mono uppercase">
                    PROCESSO DE SELEÇÃO EXCLUSIVO NOVA CLUB©
                  </p>
                </div>

                <p className="text-sm text-zinc-400 max-w-md mx-auto leading-relaxed">
                  Estimado(a) <strong className="text-white">{formData.fullName}</strong>, sua aplicação passará pelo crivo analítico e estratégico do nosso comitê de talentos globais. Caso seu perfil corresponda aos nossos rigorosos padrões de representação, entraremos em contato diretamente através dos canais corporativos fornecidos.
                </p>

                <div className="bg-zinc-950 border border-zinc-900 rounded-2xl p-4 max-w-sm mx-auto text-left space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-500 font-mono">ID PROTOCOLO:</span>
                    <span className="text-white font-mono font-medium">#NVC-{Math.floor(100000 + Math.random() * 900000)}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-500 font-mono">NICHO PRINCIPAL:</span>
                    <span className="text-white font-semibold">{formData.primaryNiche}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-zinc-500 font-mono">STATUS:</span>
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                      <span className="text-amber-400 font-medium">Sob Análise Premium</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    onClick={() => {
                      resetForm();
                      onClose();
                    }}
                    className="text-xs font-semibold uppercase tracking-widest text-black bg-white hover:bg-zinc-200 py-3.5 px-8 rounded-xl transition-all"
                  >
                    Fechar Painel
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
