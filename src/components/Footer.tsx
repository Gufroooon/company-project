import React, { useState } from 'react';
import { Sparkles, ArrowUp, Send, Check } from 'lucide-react';
import diataskertasImg from '../assets/diataskertas.jpeg';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

export const Footer: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].footer;

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setNewsletterEmail('');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative pt-16 pb-12 border-t transition-colors bg-white text-emerald-900 border-emerald-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        
        {/* Newsletter removed per request */}

        {/* Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center space-x-3">
              <img src={diataskertasImg} alt="Diatas Kertas" className="w-10 h-10 rounded-full object-cover" />
              <div className="flex flex-col leading-tight">
                <span className="font-heading font-extrabold text-2xl tracking-tight text-emerald-900">
                  Diatas Kertas<span className="text-emerald-500">.</span>
                </span>
              </div>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed max-w-sm">
              {t.tagline}
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-3 pt-2">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl border bg-emerald-50 text-slate-600 hover:text-white hover:bg-emerald-500 border-emerald-100 transition-colors" aria-label="GitHub">
                <FaGithub className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl border bg-emerald-50 text-slate-600 hover:text-white hover:bg-emerald-500 border-emerald-100 transition-colors" aria-label="LinkedIn">
                <FaLinkedin className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-xl border bg-emerald-50 text-slate-600 hover:text-white hover:bg-emerald-500 border-emerald-100 transition-colors" aria-label="Twitter">
                <FaTwitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-heading font-bold text-slate-900 text-xs tracking-wider uppercase">
              {t.quickLinks}
            </h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><a href="#home" className="hover:text-emerald-600 transition-colors">{language === 'id' ? 'Beranda' : 'Home'}</a></li>
              <li><a href="#services" className="hover:text-emerald-600 transition-colors">{language === 'id' ? 'Layanan Utama' : 'Main Services'}</a></li>
              <li><a href="#about" className="hover:text-emerald-600 transition-colors">{language === 'id' ? 'Tentang Kami' : 'About Us'}</a></li>
              <li><a href="#team" className="hover:text-emerald-600 transition-colors">{language === 'id' ? 'Tim Kami' : 'Our Team'}</a></li>
              <li><a href="#contact" className="hover:text-emerald-600 transition-colors">{language === 'id' ? 'Kontak' : 'Contact'}</a></li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-heading font-bold text-slate-900 text-xs tracking-wider uppercase">
              {t.services}
            </h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><a href="#services" className="hover:text-emerald-600 transition-colors">{language === 'id' ? 'Website Profil Usaha' : 'Business Profile Website'}</a></li>
              <li><a href="#services" className="hover:text-emerald-600 transition-colors">{language === 'id' ? 'Katalog Produk dan Jasa' : 'Product and Service Catalog'}</a></li>
              <li><a href="#services" className="hover:text-emerald-600 transition-colors">{language === 'id' ? 'Landing Page Promosi' : 'Promotion Landing Page'}</a></li>
              <li><a href="#services" className="hover:text-emerald-600 transition-colors">{language === 'id' ? 'Integrasi WhatsApp dan Maps' : 'WhatsApp and Maps Integration'}</a></li>
              <li><a href="#services" className="hover:text-emerald-600 transition-colors">{language === 'id' ? 'Perawatan Website' : 'Website Maintenance'}</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div>
            {t.copyright}
          </div>

          <div className="flex items-center space-x-6">
            <span>{t.legal}</span>

            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-full transition-colors border bg-emerald-50 text-slate-700 hover:text-white hover:bg-emerald-500 border-emerald-100"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
