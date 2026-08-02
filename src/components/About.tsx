import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Layers, Search, Sparkles, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { translations } from '../data/translations';

const featureIcons = [
  <Zap className="w-6 h-6 text-amber-500" />,
  <Layers className="w-6 h-6 text-emerald-500" />,
  <Search className="w-6 h-6 text-emerald-500" />,
  <Sparkles className="w-6 h-6 text-green-500" />,
  <ShieldCheck className="w-6 h-6 text-lime-600" />,
];

export const About: React.FC = () => {
  const { language } = useLanguage();
  const { theme } = useTheme();
  const t = translations[language].about;

  return (
    <section id="about" className={`py-24 relative border-t border-b transition-colors ${
      theme === 'dark'
        ? 'bg-slate-950/60 border-white/5'
        : 'bg-slate-50 border-slate-200'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        
        {/* Tag */}
        <div className="flex justify-center mb-6">
          <span className={`px-4 py-1.5 rounded-full font-mono text-xs font-bold uppercase tracking-widest border ${
            theme === 'dark'
              ? 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20'
              : 'bg-emerald-50 text-emerald-700 border-emerald-200'
          }`}>
            {t.tag}
          </span>
        </div>

        {/* Headline */}
        <h2 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-center text-slate-900 dark:text-white tracking-tight max-w-4xl mx-auto mb-12 leading-tight">
          {t.title}
        </h2>

        {/* Story Banner */}
        <div className={`p-8 sm:p-10 rounded-3xl border mb-16 max-w-5xl mx-auto text-center space-y-4 shadow-xl ${
          theme === 'dark'
            ? 'glass-card bg-slate-900/80 border-white/10 text-slate-200'
            : 'bg-white border-slate-200/90 text-slate-800 shadow-slate-200/40'
        }`}>
          <h3 className="font-heading font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white">
            {t.storyHeading}
          </h3>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
            {t.storyBody1}
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {t.features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className={`p-7 rounded-3xl border transition-all duration-300 shadow-lg flex flex-col justify-between hover:-translate-y-1 ${
                theme === 'dark'
                  ? 'glass-card bg-slate-900/85 border-white/10 hover:border-emerald-400/40 text-white'
                  : 'bg-white border-emerald-100 hover:border-emerald-300 text-slate-900 shadow-emerald-100/50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center shadow-inner ${
                    theme === 'dark'
                      ? 'bg-slate-950 border-white/10'
                      : 'bg-slate-50 border-slate-200'
                  }`}>
                    {featureIcons[index]}
                  </div>

                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold border ${
                    theme === 'dark'
                      ? 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20'
                      : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  }`}>
                    {feature.highlight}
                  </span>
                </div>

                <h4 className="font-heading font-bold text-xl text-slate-900 dark:text-white mb-2">
                  {feature.title}
                </h4>

                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
