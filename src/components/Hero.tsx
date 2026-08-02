import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, ShieldCheck, Zap, Layers, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { translations } from '../data/translations';

export const Hero: React.FC = () => {
  const { language } = useLanguage();
  const { theme } = useTheme();
  const t = translations[language].hero;

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 25,
        y: (e.clientY / window.innerHeight - 0.5) * 25,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="home" className="relative min-h-[92vh] pt-32 pb-20 flex items-center justify-center overflow-hidden">
      {/* Interactive Ambient Glow */}
      <motion.div
        animate={{
          x: mousePos.x * 1.5,
          y: mousePos.y * 1.5,
        }}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
        className={`absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] rounded-full blur-[140px] pointer-events-none ${
          theme === 'dark' ? 'bg-emerald-400/20 opacity-100' : 'bg-emerald-300/25 opacity-80'
        }`}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: Catchy Editorial Typography */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 flex flex-col items-start space-y-7"
          >
            {/* Status Badge */}
            <div className={`inline-flex items-center space-x-2.5 px-4 py-2 rounded-full text-xs font-mono font-bold tracking-wider uppercase border ${
              theme === 'dark'
                ? 'bg-emerald-400/10 text-emerald-300 border-emerald-400/30'
                : 'bg-emerald-50 text-emerald-700 border-emerald-200 shadow-sm'
            }`}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{t.badge}</span>
            </div>

            {/* Asymmetrical Headline */}
            <h1 className="font-heading font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.08] text-slate-900 dark:text-white">
              {language === 'id' ? (
                <>
                  Website profesional untuk <span className="bg-gradient-to-r from-emerald-600 via-green-400 to-lime-500 bg-clip-text text-transparent">usaha yang ingin dipercaya</span> pelanggan.
                </>
              ) : (
                <>
                  Professional websites that help <span className="bg-gradient-to-r from-emerald-600 via-green-400 to-lime-500 bg-clip-text text-transparent">customers trust</span> your business.
                </>
              )}
            </h1>

            {/* Subtitle */}
            <p className="text-slate-600 dark:text-slate-300 text-lg sm:text-xl font-normal leading-relaxed max-w-2xl">
              {t.subheadline}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2 w-full sm:w-auto">
              <a
                href="#contact"
                className="group relative inline-flex items-center justify-center space-x-3 px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-white font-heading font-bold text-base rounded-2xl shadow-xl shadow-emerald-300/40 hover:shadow-emerald-300/60 transition-all duration-300 hover:-translate-y-0.5 border border-emerald-300/60 overflow-hidden"
              >
                <span className="relative z-10">{t.ctaPrimary}</span>
                <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#services"
                className={`inline-flex items-center justify-center space-x-2 px-7 py-4 glass-card font-heading font-semibold text-base rounded-2xl transition-all duration-300 ${
                  theme === 'dark'
                    ? 'hover:bg-slate-800/80 text-slate-200 border-white/15'
                    : 'hover:bg-emerald-50 text-slate-800 border-emerald-100 shadow-sm'
                }`}
              >
                <span>{t.ctaSecondary}</span>
              </a>
            </div>

            {/* Key Metrics Bar */}
            <div className="pt-8 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-6 w-full">
              <div>
                <div className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
                  80<span className="text-emerald-500">+</span>
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
                  {t.stats.projects}
                </div>
              </div>

              <div>
                <div className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
                  30<span className="text-green-400">+</span>
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
                  {t.stats.clients}
                </div>
              </div>

              <div>
                <div className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
                  100<span className="text-emerald-500">%</span>
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
                  {t.stats.satisfaction}
                </div>
              </div>

              <div>
                <div className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight">
                  7<span className="text-lime-500">+</span>
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1">
                  {t.stats.experience}
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Business Website Preview Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              x: mousePos.x * -0.5,
              y: mousePos.y * -0.5,
            }}
            className="lg:col-span-5 relative flex justify-center items-center"
          >
            {/* Outer Glow */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-emerald-300/30 via-lime-200/30 to-green-200/30 rounded-3xl blur-2xl opacity-60 animate-pulse-glow" />

            {/* Code Card Window */}
            <div className={`relative w-full glass-card border rounded-3xl shadow-2xl p-6 transition-colors ${
              theme === 'dark'
                ? 'bg-slate-900/90 border-white/20 text-slate-100'
                : 'bg-slate-900 border-slate-800 text-slate-100 shadow-slate-900/20'
            }`}>
              {/* Window Controls Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 font-mono text-xs text-slate-400 flex items-center">
                    <Code2 className="w-3.5 h-3.5 mr-1.5 text-emerald-300" />
                    {t.codePreview.file}
                  </span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  {t.codePreview.status}
                </span>
              </div>

              {/* Business Package Summary */}
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-mono text-emerald-300 uppercase font-bold mb-2">
                    {language === 'id' ? 'Yang pelanggan lihat' : 'What customers see'}
                  </p>
                  <h3 className="font-heading font-extrabold text-2xl text-white leading-tight">
                    {language === 'id' ? 'Profil usaha, katalog, lokasi, dan tombol WhatsApp dalam satu website.' : 'Business profile, catalog, location, and WhatsApp button in one website.'}
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-2.5 text-sm">
                  {[
                    language === 'id' ? 'Halaman mudah dibaca dari HP' : 'Easy to read on mobile',
                    language === 'id' ? 'Produk atau layanan tersusun rapi' : 'Products or services arranged clearly',
                    language === 'id' ? 'Tombol WhatsApp untuk order cepat' : 'WhatsApp button for quick orders',
                    language === 'id' ? 'Maps agar lokasi mudah ditemukan' : 'Maps so your location is easy to find'
                  ].map((item) => (
                    <div key={item} className="flex items-center space-x-2 rounded-xl border border-white/5 bg-slate-950/60 p-3">
                      <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-emerald-300" />
                      <span className="text-slate-200">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Execution Metrics */}
              <div className="mt-6 pt-4 border-t border-white/10 grid grid-cols-2 gap-3 text-xs font-mono">
                <div className="flex items-center space-x-2 bg-slate-950/70 p-2.5 rounded-xl border border-white/5">
                  <Zap className="w-4 h-4 text-lime-300 flex-shrink-0" />
                  <div>
                    <div className="text-[10px] text-slate-400">{language === 'id' ? 'PERFORMA' : 'PERFORMANCE'}</div>
                    <div className="text-white font-bold">{t.codePreview.speed}</div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 bg-slate-950/70 p-2.5 rounded-xl border border-white/5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <div>
                    <div className="text-[10px] text-slate-400">{language === 'id' ? 'KONTAK' : 'CONTACT'}</div>
                    <div className="text-white font-bold">{t.codePreview.uptime}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Card 1 */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className={`absolute -top-6 -right-6 p-4 rounded-2xl border shadow-2xl hidden sm:flex items-center space-x-3 max-w-[210px] ${
                theme === 'dark'
                  ? 'glass-card border-white/20 bg-slate-900/90 text-white'
                  : 'bg-white border-slate-200 text-slate-900 shadow-slate-200/50'
              }`}
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-600">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold">{language === 'id' ? 'Siap Promosi' : 'Promotion Ready'}</div>
                <div className="text-[10px] text-slate-400">{language === 'id' ? 'Bio IG, brosur, iklan' : 'Bio, brochure, ads'}</div>
              </div>
            </motion.div>

            {/* Floating Card 2 */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className={`absolute -bottom-7 -left-6 p-4 rounded-2xl border shadow-2xl hidden sm:flex items-center space-x-3 ${
                theme === 'dark'
                  ? 'glass-card border-white/20 bg-slate-900/90 text-white'
                  : 'bg-white border-slate-200 text-slate-900 shadow-slate-200/50'
              }`}
            >
              <div className="w-9 h-9 rounded-xl bg-lime-100 border border-lime-300 flex items-center justify-center text-lime-700">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold">{language === 'id' ? 'Mudah Dihubungi' : 'Easy Contact'}</div>
                <div className="text-[10px] text-emerald-500">WhatsApp + Maps</div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
