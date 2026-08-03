import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import diataskertasImg from '../assets/diataskertas.jpeg';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

export const Navbar: React.FC = () => {
  const { language, toggleLanguage } = useLanguage();
  const t = translations[language].nav;

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: t.home, href: '#home' },
    { id: 'services', label: t.services, href: '#services' },
    { id: 'about', label: t.about, href: '#about' },
    { id: 'team', label: t.team, href: '#team' },
    { id: 'contact', label: t.contact, href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = navLinks.map(link => link.id);
      const scrollPosition = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(sections[i]);
        if (sectionEl && sectionEl.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex justify-center px-4 sm:px-6 pt-4 sm:pt-5 pointer-events-none">
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`pointer-events-auto flex items-center justify-between w-full max-w-5xl transition-all duration-300 rounded-full border shadow-xl backdrop-blur-xl ${
          isScrolled
            ? 'py-2.5 px-5 bg-white/90 border-slate-200 shadow-slate-200/50 text-slate-900'
            : 'py-3.5 px-7 bg-white/80 border-slate-200/80 text-slate-900'
        }`}
      >
        {/* Brand Logo */}
        <a href="#home" className="flex items-center space-x-3 group">
          <div className="w-9 h-9 rounded-full bg-white p-0.5 shadow-md group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-emerald-100 rounded-full flex items-center justify-center overflow-hidden">
              <img src={diataskertasImg} alt="Diatas Kertas" className="w-5 h-5 object-cover" />
            </div>
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-heading font-extrabold text-xl tracking-tight text-emerald-900">
              Diatas Kertas<span className="text-emerald-500">.</span>
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center space-x-1 p-1 rounded-full border bg-emerald-50 border-emerald-100">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative flex-1 min-w-[100px] px-4 py-1.5 text-center text-xs font-semibold rounded-full transition-colors duration-200 ${
                  isActive
                            ? 'text-white font-bold'
                    : 'text-emerald-700 hover:text-emerald-900'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    className="absolute inset-0 bg-emerald-500 rounded-full shadow-md"
                    transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-mono font-bold rounded-full border transition-all bg-emerald-50 text-emerald-700 hover:text-emerald-900 border-emerald-100"
            title="Switch Language"
          >
            <Globe className="w-3.5 h-3.5 text-emerald-500" />
            <span className="uppercase">{language}</span>
          </button>

          {/* Theme toggle intentionally removed for light-only layout */}

          {/* Start Project CTA Button */}
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center space-x-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-emerald-500 hover:bg-emerald-400 rounded-full shadow-lg hover:shadow-emerald-300/40 transition-all border border-emerald-300/50"
          >
            <span>{t.startProject}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full border bg-slate-100 text-slate-700 border-slate-200"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="pointer-events-auto absolute top-20 left-4 right-4 border rounded-3xl p-6 shadow-2xl flex flex-col space-y-3 md:hidden bg-white/95 border-slate-200 text-slate-900">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-semibold py-2.5 px-4 rounded-xl transition-colors ${
                  activeSection === link.id
                    ? 'bg-emerald-500 text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-3 bg-emerald-500 text-white font-semibold rounded-2xl shadow-lg mt-2"
            >
              {t.startProject}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
