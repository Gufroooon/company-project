import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Smartphone, Layout, Cpu, ShieldCheck, ArrowUpRight, Megaphone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { SERVICES_DATA } from '../data/mockData';
import { translations } from '../data/translations';

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe className="w-7 h-7 text-emerald-500" />,
  Smartphone: <Smartphone className="w-7 h-7 text-green-500" />,
  Layout: <Layout className="w-7 h-7 text-lime-600" />,
  Cpu: <Cpu className="w-7 h-7 text-emerald-500" />,
  Server: <Megaphone className="w-7 h-7 text-green-500" />,
  ShieldCheck: <ShieldCheck className="w-7 h-7 text-teal-500" />,
};

export const Services: React.FC = () => {
  const { language } = useLanguage();
  const { theme } = useTheme();
  const t = translations[language].services;

  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <span className={`px-4 py-1.5 rounded-full font-mono text-xs font-bold uppercase tracking-widest border ${
            theme === 'dark'
              ? 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20'
              : 'bg-emerald-50 text-emerald-700 border-emerald-200'
          }`}>
            {t.tag}
          </span>
          
          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-slate-900 dark:text-white tracking-tight max-w-3xl">
            {t.title}
          </h2>

          <p className="text-slate-600 dark:text-slate-300 text-lg max-w-2xl leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {SERVICES_DATA.slice(0, 5).map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`${service.colSpan} group relative rounded-3xl border transition-all duration-300 shadow-xl overflow-hidden flex flex-col justify-between p-8 hover:-translate-y-1 ${
                theme === 'dark'
                  ? 'glass-card bg-slate-900/90 border-white/15 hover:border-emerald-400/50 text-white'
                  : 'bg-white border-emerald-100 hover:border-emerald-300 text-slate-900 shadow-emerald-100/60'
              }`}
            >
              {/* Background Accent Mesh */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.colorGradient} opacity-20 group-hover:opacity-40 transition-opacity pointer-events-none`} />

              <div>
                {/* Header Icon & Badge */}
                <div className="flex items-center justify-between mb-8">
                  <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center shadow-md group-hover:scale-105 transition-transform ${
                    theme === 'dark'
                      ? 'bg-slate-950/80 border-white/10'
                      : 'bg-slate-50 border-slate-200'
                  }`}>
                    {iconMap[service.iconName]}
                  </div>

                  <span className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border ${
                    theme === 'dark'
                      ? 'bg-white/5 text-slate-300 border-white/10'
                      : 'bg-slate-100 text-slate-700 border-slate-200'
                  }`}>
                    {t.bento[service.id === 'web-dev' ? 'web' : service.id === 'mobile-dev' ? 'mobile' : service.id === 'ui-ux' ? 'design' : service.id === 'system-integration' ? 'integration' : 'support']?.badge || service.badge}
                  </span>
                </div>

                {/* Subtitle & Title */}
                <div className="text-xs font-mono text-emerald-600 dark:text-emerald-300 mb-1 font-bold uppercase tracking-wider">
                  {service.subtitle[language]}
                </div>
                
                <h3 className="font-heading font-bold text-2xl text-slate-900 dark:text-white mb-3 group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors">
                  {t.bento[service.id === 'web-dev' ? 'web' : service.id === 'mobile-dev' ? 'mobile' : service.id === 'ui-ux' ? 'design' : service.id === 'system-integration' ? 'integration' : 'support']?.title || service.title[language]}
                </h3>

                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-8">
                  {t.bento[service.id === 'web-dev' ? 'web' : service.id === 'mobile-dev' ? 'mobile' : service.id === 'ui-ux' ? 'design' : service.id === 'system-integration' ? 'integration' : 'support']?.desc || service.description[language]}
                </p>
              </div>

              {/* Tech Stack Pills Footer */}
              <div className={`pt-4 border-t flex flex-wrap items-center justify-between gap-2 ${
                theme === 'dark' ? 'border-white/10' : 'border-slate-100'
              }`}>
                <div className="flex flex-wrap gap-1.5">
                  {service.techTags.map((tag, idx) => (
                    <span
                      key={idx}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium border ${
                        theme === 'dark'
                          ? 'bg-slate-950/70 text-slate-300 border-white/5'
                          : 'bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href="#contact"
                  className="p-2 rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300 hover:bg-emerald-500 hover:text-white transition-all flex-shrink-0"
                  aria-label="Inquire service"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
