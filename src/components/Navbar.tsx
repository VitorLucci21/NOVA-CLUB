import React, { useState, useEffect } from 'react';
import { FullLogo } from './Logo';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenApply: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenApply }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Add scroll listener to enable elegant glassmorphic background transition
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'A Rede', href: '#sobre' },
    { name: 'Pillars', href: '#servicos' },
    { name: 'Niches', href: '#talentos' },
    { name: 'Processo', href: '#processo' },
    { name: 'Manifesto', href: '#manifesto' }
  ];

  return (
    <nav className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
      isScrolled 
        ? 'bg-black/85 backdrop-blur-md py-4 border-b border-zinc-900/80 shadow-2xl' 
        : 'bg-transparent py-6 border-b border-transparent'
    }`}>
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16 flex items-center justify-between">
        
        {/* Full Brand Logo */}
        <a href="#home" className="hover:opacity-90 transition-opacity">
          <FullLogo size={32} variant="white" />
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs uppercase tracking-[0.2em] font-sans font-medium text-zinc-400 hover:text-white transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Action Button & Menu Toggles */}
        <div className="flex items-center gap-5">
          <button
            onClick={onOpenApply}
            className="hidden sm:inline-flex items-center gap-1.5 bg-white hover:bg-neutral-200 text-black font-sans font-bold text-[10px] uppercase tracking-[0.18em] px-5 py-3 rounded-full transition-all duration-300 transform hover:scale-[1.02] cursor-pointer"
          >
            Apply Now
            <ArrowUpRight size={12} />
          </button>

          {/* Mobile Menu Icon toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-1 px-1.5 md:hidden text-zinc-400 hover:text-white transition-colors"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-[65px] bg-black/98 z-40 flex flex-col p-8 space-y-10 md:hidden border-t border-zinc-900">
          <div className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-base uppercase tracking-widest font-sans font-semibold text-zinc-300 hover:text-white text-left transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-6 border-t border-zinc-900">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenApply();
              }}
              className="w-full text-center flex items-center justify-center gap-2 bg-white text-black font-semibold text-xs uppercase tracking-widest py-4.5 rounded-full transition-all"
            >
              Apply For Representation
              <ArrowUpRight size={14} />
            </button>
            <p className="text-[10px] text-center text-zinc-650 font-mono uppercase tracking-widest mt-6">
              SELEÇÃO EXCLUSIVA • NOVA CLUB©
            </p>
          </div>
        </div>
      )}
    </nav>
  );
};
