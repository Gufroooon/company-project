import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { translations } from '../data/translations';

export const Contact: React.FC = () => {
  const { language } = useLanguage();
  const { theme } = useTheme();
  const t = translations[language].contact;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'web-dev',
    budget: '$10,000 - $25,000',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);

      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 }
      });
    }, 1000);
  };

  return (
    <section id="contact" className={`py-24 relative border-t transition-colors ${
      theme === 'dark'
        ? 'bg-slate-950/90 border-white/5'
        : 'bg-slate-50 border-slate-200'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <span className={`px-4 py-1.5 rounded-full font-mono text-xs font-bold uppercase tracking-widest border ${
            theme === 'dark'
              ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
              : 'bg-blue-50 text-blue-600 border-blue-200'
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

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Status Availability */}
            <div className={`p-6 rounded-3xl border flex items-center space-x-4 ${
              theme === 'dark'
                ? 'glass-card border-emerald-500/30 bg-emerald-500/10'
                : 'bg-emerald-50 border-emerald-200 text-emerald-950'
            }`}>
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <div>
                <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold uppercase">AVAILABILITY STATUS</div>
                <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">{t.info.status}</div>
              </div>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-4">
              <div className={`p-6 rounded-3xl border flex items-center space-x-4 transition-colors ${
                theme === 'dark'
                  ? 'glass-card bg-slate-900/80 border-white/10 text-white'
                  : 'bg-white border-slate-200 text-slate-900 shadow-slate-200/40 shadow-lg'
              }`}>
                <div className="w-12 h-12 rounded-2xl bg-blue-600/15 border border-blue-500/30 flex items-center justify-center text-blue-500 flex-shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400 uppercase font-bold">EMAIL US</div>
                  <a href={`mailto:${t.info.email}`} className="text-base font-bold text-slate-900 dark:text-white hover:text-blue-500 transition-colors">
                    {t.info.email}
                  </a>
                </div>
              </div>

              <div className={`p-6 rounded-3xl border flex items-center space-x-4 transition-colors ${
                theme === 'dark'
                  ? 'glass-card bg-slate-900/80 border-white/10 text-white'
                  : 'bg-white border-slate-200 text-slate-900 shadow-slate-200/40 shadow-lg'
              }`}>
                <div className="w-12 h-12 rounded-2xl bg-cyan-600/15 border border-cyan-500/30 flex items-center justify-center text-cyan-500 flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400 uppercase font-bold">WHATSAPP / PHONE</div>
                  <a href={`tel:${t.info.phone}`} className="text-base font-bold text-slate-900 dark:text-white hover:text-cyan-500 transition-colors">
                    {t.info.phone}
                  </a>
                </div>
              </div>

              <div className={`p-6 rounded-3xl border flex items-center space-x-4 transition-colors ${
                theme === 'dark'
                  ? 'glass-card bg-slate-900/80 border-white/10 text-white'
                  : 'bg-white border-slate-200 text-slate-900 shadow-slate-200/40 shadow-lg'
              }`}>
                <div className="w-12 h-12 rounded-2xl bg-indigo-600/15 border border-indigo-500/30 flex items-center justify-center text-indigo-500 flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400 uppercase font-bold">STUDIO LOCATION</div>
                  <div className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                    {t.info.address}
                  </div>
                </div>
              </div>
            </div>

            {/* SLA Guarantees */}
            <div className="pt-2 grid grid-cols-2 gap-4 text-xs font-mono text-slate-500">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-blue-500" />
                <span>Response &lt; 2 hours</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>NDA protected</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className={`p-8 sm:p-10 rounded-3xl border shadow-2xl relative ${
              theme === 'dark'
                ? 'glass-card bg-slate-900/90 border-white/15 text-white'
                : 'bg-white border-slate-200 text-slate-900 shadow-slate-200/50'
            }`}
          >
            {submitted ? (
              <div className="py-12 text-center space-y-6">
                <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-400 text-emerald-500 flex items-center justify-center mx-auto animate-bounce">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">
                  Pesan Terkirim!
                </h3>
                <p className="text-slate-600 dark:text-slate-300 max-w-md mx-auto text-base">
                  {t.form.successMsg}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl text-sm transition-colors shadow-md"
                >
                  Kirim Pesan Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-slate-700 dark:text-slate-300 mb-2">
                      {t.form.nameLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={t.form.namePlaceholder}
                      className={`w-full px-4 py-3.5 rounded-2xl border transition-all text-sm focus:outline-none focus:border-blue-500 ${
                        theme === 'dark'
                          ? 'bg-slate-950/80 border-white/10 text-white placeholder-slate-500'
                          : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>

                  {/* Email Input */}
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-slate-700 dark:text-slate-300 mb-2">
                      {t.form.emailLabel} *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder={t.form.emailPlaceholder}
                      className={`w-full px-4 py-3.5 rounded-2xl border transition-all text-sm focus:outline-none focus:border-blue-500 ${
                        theme === 'dark'
                          ? 'bg-slate-950/80 border-white/10 text-white placeholder-slate-500'
                          : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Service Selector */}
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-slate-700 dark:text-slate-300 mb-2">
                      {t.form.serviceLabel}
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className={`w-full px-4 py-3.5 rounded-2xl border transition-all text-sm focus:outline-none focus:border-blue-500 ${
                        theme === 'dark'
                          ? 'bg-slate-950/80 border-white/10 text-white'
                          : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    >
                      <option value="web-dev">Web & Web Apps</option>
                      <option value="mobile-dev">iOS & Android Apps</option>
                      <option value="ui-ux">UI/UX Design System</option>
                      <option value="integration">Integrasi Sistem</option>
                      <option value="maintenance">Maintenance & Security</option>
                    </select>
                  </div>

                  {/* Budget Selector */}
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-slate-700 dark:text-slate-300 mb-2">
                      {t.form.budgetLabel}
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className={`w-full px-4 py-3.5 rounded-2xl border transition-all text-sm focus:outline-none focus:border-blue-500 ${
                        theme === 'dark'
                          ? 'bg-slate-950/80 border-white/10 text-white'
                          : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    >
                      <option value="$3k - $5k">$3,000 - $5,000</option>
                      <option value="$5k - $15k">$5,000 - $15,000</option>
                      <option value="$15k - $30k">$15,000 - $30,000</option>
                      <option value="$30k+">$30,000+</option>
                    </select>
                  </div>
                </div>

                {/* Message Textarea */}
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-slate-700 dark:text-slate-300 mb-2">
                    {t.form.messageLabel} *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={t.form.messagePlaceholder}
                    className={`w-full px-4 py-3.5 rounded-2xl border transition-all text-sm resize-none focus:outline-none focus:border-blue-500 ${
                      theme === 'dark'
                        ? 'bg-slate-950/80 border-white/10 text-white placeholder-slate-500'
                        : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-8 bg-blue-600 hover:bg-blue-500 text-white font-heading font-bold text-base rounded-2xl shadow-xl shadow-blue-600/30 transition-all flex items-center justify-center space-x-2 border border-blue-400/30 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>{t.form.submitting}</span>
                  ) : (
                    <>
                      <span>{t.form.submitBtn}</span>
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
};
