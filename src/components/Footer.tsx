import React, { useState } from 'react';
import { Sparkles, ArrowUp, Send, Check } from 'lucide-react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { translations } from '../data/translations';

export const Footer: React.FC = () => {
  const { language } = useLanguage();
  const { theme } = useTheme();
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
    <footer className={`relative pt-16 pb-12 border-t transition-colors ${
      theme === 'dark'
        ? 'bg-slate-950 text-slate-300 border-white/10'
        : 'bg-white text-slate-700 border-slate-200'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        
        {/* Newsletter Card */}
        <div className={`p-8 sm:p-10 rounded-3xl border shadow-xl mb-14 relative overflow-hidden ${
          theme === 'dark'
            ? 'glass-card bg-slate-900/90 border-white/15'
            : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            <div className="lg:col-span-7 space-y-2">
              <h3 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
                {t.newsletterTitle}
              </h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xl">
                {t.newsletterDesc}
              </p>
            </div>

            <div className="lg:col-span-5">
              {subscribed ? (
                <div className="p-4 bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center space-x-3 text-sm font-semibold">
                  <Check className="w-5 h-5" />
                  <span>{language === 'id' ? 'Email berhasil terdaftar!' : 'Email registered successfully!'}</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-center space-x-2">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder={t.newsletterPlaceholder}
                    className={`w-full px-4 py-3 rounded-2xl border text-sm focus:outline-none focus:border-emerald-400 ${
                      theme === 'dark'
                        ? 'bg-slate-950 border-white/10 text-white placeholder-slate-500'
                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                  <button
                    type="submit"
                    className="px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold rounded-2xl transition-all shadow-md flex-shrink-0 flex items-center space-x-2 text-sm"
                  >
                    <span className="hidden sm:inline">{t.subscribeBtn}</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>

        {/* Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-lime-300 p-0.5">
                <div className="w-full h-full bg-slate-950 dark:bg-slate-950 light:bg-white rounded-full flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                </div>
              </div>
              <span className="font-heading font-extrabold text-2xl tracking-tight text-slate-900 dark:text-white">
                UsahaMaju<span className="text-emerald-500">.</span>
              </span>
            </div>

            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-sm">
              {t.tagline}
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-3 pt-2">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={`p-2.5 rounded-xl border transition-colors ${
                theme === 'dark' ? 'bg-slate-900 text-slate-400 hover:text-white hover:bg-emerald-500 border-white/5' : 'bg-emerald-50 text-slate-600 hover:text-white hover:bg-emerald-500 border-emerald-100'
              }`} aria-label="GitHub">
                <FaGithub className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={`p-2.5 rounded-xl border transition-colors ${
                theme === 'dark' ? 'bg-slate-900 text-slate-400 hover:text-white hover:bg-emerald-500 border-white/5' : 'bg-emerald-50 text-slate-600 hover:text-white hover:bg-emerald-500 border-emerald-100'
              }`} aria-label="LinkedIn">
                <FaLinkedin className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className={`p-2.5 rounded-xl border transition-colors ${
                theme === 'dark' ? 'bg-slate-900 text-slate-400 hover:text-white hover:bg-emerald-500 border-white/5' : 'bg-emerald-50 text-slate-600 hover:text-white hover:bg-emerald-500 border-emerald-100'
              }`} aria-label="Twitter">
                <FaTwitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-heading font-bold text-slate-900 dark:text-white text-xs tracking-wider uppercase">
              {t.quickLinks}
            </h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li><a href="#home" className="hover:text-emerald-600 transition-colors">{language === 'id' ? 'Beranda' : 'Home'}</a></li>
              <li><a href="#services" className="hover:text-emerald-600 transition-colors">{language === 'id' ? 'Layanan Utama' : 'Main Services'}</a></li>
              <li><a href="#about" className="hover:text-emerald-600 transition-colors">{language === 'id' ? 'Tentang Kami' : 'About Us'}</a></li>
              <li><a href="#team" className="hover:text-emerald-600 transition-colors">{language === 'id' ? 'Tim Kami' : 'Our Team'}</a></li>
              <li><a href="#contact" className="hover:text-emerald-600 transition-colors">{language === 'id' ? 'Kontak' : 'Contact'}</a></li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-heading font-bold text-slate-900 dark:text-white text-xs tracking-wider uppercase">
              {t.services}
            </h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li><a href="#services" className="hover:text-emerald-600 transition-colors">{language === 'id' ? 'Website Profil Usaha' : 'Business Profile Website'}</a></li>
              <li><a href="#services" className="hover:text-emerald-600 transition-colors">{language === 'id' ? 'Katalog Produk dan Jasa' : 'Product and Service Catalog'}</a></li>
              <li><a href="#services" className="hover:text-emerald-600 transition-colors">{language === 'id' ? 'Landing Page Promosi' : 'Promotion Landing Page'}</a></li>
              <li><a href="#services" className="hover:text-emerald-600 transition-colors">{language === 'id' ? 'Integrasi WhatsApp dan Maps' : 'WhatsApp and Maps Integration'}</a></li>
              <li><a href="#services" className="hover:text-emerald-600 transition-colors">{language === 'id' ? 'Perawatan Website' : 'Website Maintenance'}</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-6 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div>
            {t.copyright}
          </div>

          <div className="flex items-center space-x-6">
            <span>{t.legal}</span>

            <button
              onClick={scrollToTop}
              className={`p-2.5 rounded-full transition-colors border ${
                theme === 'dark'
                  ? 'bg-slate-900 text-slate-300 hover:text-white hover:bg-emerald-500 border-white/10'
                  : 'bg-emerald-50 text-slate-700 hover:text-white hover:bg-emerald-500 border-emerald-100'
              }`}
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
