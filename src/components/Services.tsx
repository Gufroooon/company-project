import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Smartphone, Layout, Cpu, ShieldCheck, ArrowUpRight, Megaphone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SERVICES_DATA } from '../data/mockData';
import { translations } from '../data/translations';

const iconMap: Record<string, React.ReactNode> = {
  Globe: <Globe className="w-6 h-6 text-emerald-500" />,
  Smartphone: <Smartphone className="w-6 h-6 text-green-500" />,
  Layout: <Layout className="w-6 h-6 text-lime-600" />,
  Cpu: <Cpu className="w-6 h-6 text-emerald-500" />,
  Server: <Megaphone className="w-6 h-6 text-green-500" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-teal-500" />,
};

export const Services: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].services;

  return (
    <section id="services" className="py-16 sm:py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10 sm:mb-16 space-y-3 sm:space-y-4">
          <span className="px-4 py-1.5 rounded-full font-mono text-xs font-bold uppercase tracking-widest border bg-emerald-50 text-emerald-700 border-emerald-200">
            {t.tag}
          </span>

          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl lg:text-5xl text-slate-700 tracking-tight max-w-3xl">
            {t.title}
          </h2>

          <p className="text-slate-600 text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed px-2 sm:px-0">
            {t.subtitle}
          </p>
        </div>

        {/* Uniform Grid Layout — rata di semua ukuran layar, ga numpuk */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {SERVICES_DATA.slice(0, 5).map((service, index) => {
            const key = service.id === 'web-dev' ? 'web'
              : service.id === 'mobile-dev' ? 'mobile'
              : service.id === 'ui-ux' ? 'design'
              : service.id === 'system-integration' ? 'integration'
              : 'support';
            const bento = t.bento[key];

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group relative rounded-2xl border transition-all duration-300 overflow-hidden flex flex-col p-5 sm:p-6 hover:-translate-y-1 bg-white border-slate-200 hover:border-emerald-300 text-slate-900 shadow-md shadow-slate-200/50"
              >
                {/* Icon & Badge */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl border flex items-center justify-center flex-shrink-0 bg-emerald-50 border-emerald-100">
                    {iconMap[service.iconName]}
                  </div>

                  <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border whitespace-nowrap bg-emerald-50 text-emerald-700 border-emerald-100">
                    {bento?.badge || service.badge}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="font-heading font-bold text-lg sm:text-xl text-slate-700 mb-2 group-hover:text-emerald-600 transition-colors">
                  {bento?.title || service.title[language]}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed mb-5 flex-1">
                  {bento?.desc || service.description[language]}
                </p>

                {/* Footer: tech tags */}
                <div className="pt-4 border-t border-slate-100">
                  <div className="flex flex-wrap gap-1.5 min-w-0">
                    {service.techTags.slice(0, 2).map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 rounded-lg text-[10px] font-mono font-medium border truncate bg-slate-100 text-slate-700 border-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};