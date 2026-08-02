import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { translations } from '../data/translations';

// Nomor WhatsApp tujuan (format internasional, tanpa + / spasi)
const WHATSAPP_NUMBER = '628872235587';
const DISPLAY_WHATSAPP_NUMBER = '08872235587';
const MAP_LAT = -6.594711598344686;
const MAP_LNG = 106.74786909518572;
// Embed Google Maps tanpa perlu API key (pakai mode "output=embed")
const MAP_EMBED_URL = `https://www.google.com/maps?q=${MAP_LAT},${MAP_LNG}&z=17&output=embed`;
// Link untuk buka rute/arah langsung di Google Maps
const MAP_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${MAP_LAT},${MAP_LNG}`;

const SERVICE_LABELS: Record<string, string> = {
  'web-dev': 'Website Profil Usaha',
  'mobile-dev': 'Katalog Produk/Jasa',
  'ui-ux': 'Desain Website',
  'integration': 'WhatsApp dan Maps'
};

const BUDGET_LABELS: Record<string, string> = {
  '300k - 500k': 'Rp300.000 - Rp500.000',
  '500k - 1500k': 'Rp500.000 - Rp1.500.000',
  '1500k - 3000k': 'Rp1.500.000 - Rp3.000.000',
  '3000k+': 'Rp3.000.000+'
};

export const Contact: React.FC = () => {
  const { language } = useLanguage();
  const { theme } = useTheme();
  const t = translations[language].contact;

  // Manual (uncontrolled) refs — React tidak ikut campur setiap kali ketik,
  // value cuma diambil pas submit.
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const serviceRef = useRef<HTMLSelectElement>(null);
  const budgetRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = {
      name: nameRef.current?.value || '',
      email: emailRef.current?.value || '',
      service: serviceRef.current?.value || 'web-dev',
      budget: budgetRef.current?.value || '300k - 500k',
      message: messageRef.current?.value || ''
    };

    // Susun pesan WhatsApp dari isian form
    const waMessage =
      `Halo admin UsahaMaju Web, saya ingin konsultasi pembuatan website usaha.\n\n` +
      `Nama: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Layanan: ${SERVICE_LABELS[formData.service] || formData.service}\n` +
      `Budget: ${BUDGET_LABELS[formData.budget] || formData.budget}\n` +
      `Pesan: ${formData.message}`;

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMessage)}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);

      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 }
      });

      // Buka WhatsApp di tab baru dengan pesan yang sudah terisi otomatis
      window.open(waUrl, '_blank');
    }, 1000);
  };

  const handleSendAnother = () => {
    setSubmitted(false);
    // reset manual, form akan kosong lagi karena uncontrolled
    if (nameRef.current) nameRef.current.value = '';
    if (emailRef.current) emailRef.current.value = '';
    if (serviceRef.current) serviceRef.current.value = 'web-dev';
    if (budgetRef.current) budgetRef.current.value = '300k - 500k';
    if (messageRef.current) messageRef.current.value = '';
  };

  return (
    <section id="contact" className={`py-16 sm:py-24 relative border-t transition-colors overflow-hidden ${
      theme === 'dark'
        ? 'bg-slate-950/90 border-white/5'
        : 'bg-slate-50 border-slate-200'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 sm:mb-16 space-y-4">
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

          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed px-2 sm:px-0">
            {t.subtitle}
          </p>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start max-w-6xl mx-auto w-full">
          
          {/* Left Column: Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6 w-full"
          >
            {/* Status Availability */}
            <div className={`p-5 sm:p-6 rounded-3xl border flex items-center space-x-4 w-full ${
              theme === 'dark'
                ? 'glass-card border-emerald-500/30 bg-emerald-500/10'
                : 'bg-emerald-50 border-emerald-200 text-emerald-950'
            }`}>
              <span className="relative flex h-3 w-3 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <div className="min-w-0">
                <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold uppercase">AVAILABILITY STATUS</div>
                <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">{t.info.status}</div>
              </div>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-4 w-full">
              <div className={`p-5 sm:p-6 rounded-3xl border flex items-center space-x-4 transition-colors w-full ${
                theme === 'dark'
                  ? 'glass-card bg-slate-900/80 border-white/10 text-white'
                  : 'bg-white border-slate-200 text-slate-900 shadow-slate-200/40 shadow-lg'
              }`}>
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-600 flex-shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-mono text-slate-400 uppercase font-bold">EMAIL</div>
                  <a href={`mailto:${t.info.email}`} className="text-sm sm:text-base font-bold text-slate-900 dark:text-white hover:text-emerald-500 transition-colors block truncate">
                    {t.info.email}
                  </a>
                </div>
              </div>

              <div className={`p-5 sm:p-6 rounded-3xl border flex items-center space-x-4 transition-colors w-full ${
                theme === 'dark'
                  ? 'glass-card bg-slate-900/80 border-white/10 text-white'
                  : 'bg-white border-slate-200 text-slate-900 shadow-slate-200/40 shadow-lg'
              }`}>
                <div className="w-12 h-12 rounded-2xl bg-green-100 border border-green-300 flex items-center justify-center text-green-600 flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-mono text-slate-400 uppercase font-bold">WHATSAPP</div>
                  <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="text-sm sm:text-base font-bold text-slate-900 dark:text-white hover:text-green-500 transition-colors block truncate">
                    {DISPLAY_WHATSAPP_NUMBER}
                  </a>
                </div>
              </div>

              <div className={`overflow-hidden rounded-3xl border transition-colors w-full ${
                theme === 'dark'
                  ? 'glass-card bg-slate-900/80 border-white/10 text-white'
                  : 'bg-white border-slate-200 text-slate-900 shadow-slate-200/40 shadow-lg'
              }`}>
                <div className="p-5 sm:p-6 flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-lime-100 border border-lime-300 flex items-center justify-center text-lime-700 flex-shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-mono text-slate-400 uppercase font-bold">{language === 'id' ? 'LOKASI USAHA' : 'BUSINESS LOCATION'}</div>
                    <div className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 break-words">
                      {t.info.address}
                    </div>
                  </div>
                </div>
                <div className="relative h-64 w-full border-t border-slate-200 dark:border-white/10 bg-emerald-50">
                  <iframe
                    title={language === 'id' ? 'Peta lokasi usaha' : 'Business location map'}
                    src={MAP_EMBED_URL}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <a
                  href={MAP_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-400/10"
                >
                  <MapPin className="h-4 w-4" />
                  <span>{language === 'id' ? 'Buka di Google Maps' : 'Open in Google Maps'}</span>
                </a>
              </div>
            </div>

            {/* SLA Guarantees */}
            <div className="pt-2 grid grid-cols-2 gap-4 text-xs font-mono text-slate-500">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span className="truncate">{language === 'id' ? 'Respon cepat via WA' : 'Fast WhatsApp response'}</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span className="truncate">{language === 'id' ? 'Konsultasi jelas' : 'Clear consultation'}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className={`p-6 sm:p-10 rounded-3xl border shadow-2xl relative lg:col-span-7 w-full ${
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
                  {language === 'id' ? 'Pesan Terkirim!' : 'Message Ready!'}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 max-w-md mx-auto text-base">
                  {t.form.successMsg}
                </p>
                <button
                  onClick={handleSendAnother}
                  className="px-6 py-3 bg-emerald-500 text-white font-semibold rounded-xl text-sm transition-colors shadow-md hover:bg-emerald-400"
                >
                  {language === 'id' ? 'Kirim Pesan Lain' : 'Send Another Message'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 w-full">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
                  {/* Name Input */}
                  <div className="w-full">
                    <label className="block text-xs font-mono font-bold uppercase text-slate-700 dark:text-slate-300 mb-2">
                      {t.form.nameLabel} *
                    </label>
                    <input
                      type="text"
                      required
                      ref={nameRef}
                      defaultValue=""
                      placeholder={t.form.namePlaceholder}
                      className={`w-full px-4 py-3.5 rounded-2xl border transition-all text-sm focus:outline-none focus:border-emerald-400 ${
                        theme === 'dark'
                          ? 'bg-slate-950/80 border-white/10 text-white placeholder-slate-500'
                          : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>

                  {/* Email Input */}
                  <div className="w-full">
                    <label className="block text-xs font-mono font-bold uppercase text-slate-700 dark:text-slate-300 mb-2">
                      {t.form.emailLabel} *
                    </label>
                    <input
                      type="email"
                      required
                      ref={emailRef}
                      defaultValue=""
                      placeholder={t.form.emailPlaceholder}
                      className={`w-full px-4 py-3.5 rounded-2xl border transition-all text-sm focus:outline-none focus:border-emerald-400 ${
                        theme === 'dark'
                          ? 'bg-slate-950/80 border-white/10 text-white placeholder-slate-500'
                          : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
                  {/* Service Selector */}
                  <div className="w-full">
                    <label className="block text-xs font-mono font-bold uppercase text-slate-700 dark:text-slate-300 mb-2">
                      {t.form.serviceLabel}
                    </label>
                    <select
                      ref={serviceRef}
                      defaultValue="web-dev"
                      className={`w-full px-4 py-3.5 rounded-2xl border transition-all text-sm focus:outline-none focus:border-emerald-400 ${
                        theme === 'dark'
                          ? 'bg-slate-950/80 border-white/10 text-white'
                          : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    >
                      <option value="web-dev">{language === 'id' ? 'Website Profil Usaha' : 'Business Profile Website'}</option>
                      <option value="mobile-dev">{language === 'id' ? 'Katalog Produk/Jasa' : 'Product/Service Catalog'}</option>
                      <option value="ui-ux">{language === 'id' ? 'Desain Website' : 'Website Design'}</option>
                      <option value="integration">{language === 'id' ? 'WhatsApp dan Maps' : 'WhatsApp and Maps'}</option>
                    </select>
                  </div>

                  {/* Budget Selector */}
                  <div className="w-full">
                    <label className="block text-xs font-mono font-bold uppercase text-slate-700 dark:text-slate-300 mb-2">
                      {t.form.budgetLabel}
                    </label>
                    <select
                      ref={budgetRef}
                      defaultValue="300k - 500k"
                      className={`w-full px-4 py-3.5 rounded-2xl border transition-all text-sm focus:outline-none focus:border-emerald-400 ${
                        theme === 'dark'
                          ? 'bg-slate-950/80 border-white/10 text-white'
                          : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    >
                      <option value="300k - 500k">300,000 - 500,000</option>
                      <option value="500k - 1500k">500,000 - 1,500,000</option>
                      <option value="1500k - 3000k">1,500,000 - 3,000,000</option>
                      <option value="3000k+">3,000,000+</option>
                    </select>
                  </div>
                </div>

                {/* Message Textarea */}
                <div className="w-full">
                  <label className="block text-xs font-mono font-bold uppercase text-slate-700 dark:text-slate-300 mb-2">
                    {t.form.messageLabel} *
                  </label>
                  <textarea
                    rows={4}
                    required
                    ref={messageRef}
                    defaultValue=""
                    placeholder={t.form.messagePlaceholder}
                    className={`w-full px-4 py-3.5 rounded-2xl border transition-all text-sm resize-none focus:outline-none focus:border-emerald-400 ${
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
                  className="w-full py-4 px-8 bg-emerald-500 hover:bg-emerald-400 text-white font-heading font-bold text-base rounded-2xl shadow-xl shadow-emerald-300/40 transition-all flex items-center justify-center space-x-2 border border-emerald-300/50 disabled:opacity-50"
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