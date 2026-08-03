import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, RefreshCw, Maximize2, Minimize2, ShieldCheck, Sparkles, Code2, Globe } from 'lucide-react';
import type { TeamMember } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

interface PortfolioModalProps {
  member: TeamMember | null;
  isOpen: boolean;
  onClose: () => void;
}

export const PortfolioModal: React.FC<PortfolioModalProps> = ({ member, isOpen, onClose }) => {
  const { language } = useLanguage();
  const t = translations[language].team.modal;
  
  const [isLoading, setIsLoading] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [activeTab, setActiveTab] = useState<'iframe' | 'details'>('iframe');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      setIsLoading(true);
    } else {
      document.body.style.overflow = 'auto';
    }

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !member) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
        {/* Backdrop Overlay with Glass Blur */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 28 }}
          className={`relative z-10 w-full flex flex-col rounded-3xl shadow-2xl overflow-hidden bg-white text-slate-900 border border-emerald-100 transition-all duration-300 ${
            isFullscreen ? 'h-[96vh] max-w-[98vw]' : 'h-[85vh] max-w-6xl'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-white/90 backdrop-blur-md">
            {/* Member Profile Badge */}
            <div className="flex items-center space-x-4">
              <div className="relative">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-11 h-11 rounded-full object-cover border-2 border-emerald-400/80 shadow-md"
                />
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-slate-900 rounded-full" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="font-heading font-bold text-lg text-white leading-tight">
                    {member.name}
                  </h3>
                  <span className="hidden sm:inline-block px-2.5 py-0.5 text-[10px] font-mono tracking-wider font-semibold uppercase bg-emerald-400/15 text-emerald-300 border border-emerald-400/30 rounded-full">
                    {t.livePreview}
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-medium">
                  {member.role[language]}
                </p>
              </div>
            </div>

            {/* Header Controls */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              {/* Tab Toggle (Interactive Frame vs Expertise Specs) */}
              <div className="hidden md:flex bg-emerald-50 p-1 rounded-xl border border-emerald-100">
                <button
                  onClick={() => setActiveTab('iframe')}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all flex items-center space-x-1.5 ${
                    activeTab === 'iframe'
                      ? 'bg-emerald-500 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{language === 'id' ? 'Contoh Web' : 'Sample Site'}</span>
                </button>
                <button
                  onClick={() => setActiveTab('details')}
                  className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all flex items-center space-x-1.5 ${
                    activeTab === 'details'
                      ? 'bg-emerald-500 text-white shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>{t.skillsTitle}</span>
                </button>
              </div>

              {/* Open External Link */}
              <a
                href={member.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={t.openExternal}
                className="p-2 text-slate-600 hover:text-emerald-900 hover:bg-emerald-100 rounded-xl transition-colors border border-transparent"
              >
                <ExternalLink className="w-4 h-4" />
              </a>

              {/* Fullscreen Expand Button */}
              <button
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="hidden sm:flex p-2 text-slate-700 hover:text-emerald-900 hover:bg-emerald-100 rounded-xl transition-colors border border-transparent"
                title={isFullscreen ? "Restore size" : "Expand full"}
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="p-2 text-slate-700 hover:text-red-600 hover:bg-red-100 rounded-xl transition-colors border border-transparent"
                aria-label={t.close}
                title={t.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Browser Address Bar Subheader */}
          <div className="flex items-center justify-between px-6 py-2 bg-emerald-50 border-b border-emerald-100 text-xs text-slate-500 font-mono">
            <div className="flex items-center space-x-2 overflow-hidden text-ellipsis whitespace-nowrap max-w-md sm:max-w-lg">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
              <span className="text-slate-500">https://</span>
              <span className="text-slate-300 font-medium truncate">{member.portfolioUrl.replace('https://', '')}</span>
            </div>
            <div className="flex items-center space-x-2 text-[11px] text-slate-500">
              <span className="hidden sm:inline">Press ESC to close</span>
            </div>
          </div>

          {/* Modal Content Body */}
          <div className="relative flex-1 bg-white overflow-hidden">
            {activeTab === 'iframe' ? (
              <div className="relative w-full h-full">
                {/* Loading Overlay */}
                {isLoading && (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/90 text-slate-900">
                    <RefreshCw className="w-8 h-8 text-emerald-500 animate-spin mb-3" />
                    <p className="text-sm font-medium animate-pulse">{t.loading}</p>
                  </div>
                )}

                {/* Embedded Portfolio IFrame */}
                <iframe
                  src={member.portfolioUrl}
                  title={`${member.name}'s Portfolio`}
                  className="w-full h-full border-0 bg-white"
                  onLoad={() => setIsLoading(false)}
                  sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                />
              </div>
            ) : (
              /* Detailed Bio & Engineering Stack View */
              <div className="w-full h-full p-8 overflow-y-auto bg-white text-slate-900 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <Sparkles className="w-6 h-6 text-emerald-300" />
                    <h4 className="text-2xl font-heading font-bold text-slate-900">
                      {member.name} - {language === 'id' ? 'Profil Keahlian' : 'Skill Profile'}
                    </h4>
                  </div>
                   
                  <p className="text-slate-600 text-base leading-relaxed mb-8 max-w-3xl">
                    {member.bio[language]}
                  </p>

                  <div className="mb-8">
                    <h5 className="text-sm font-mono uppercase tracking-wider text-slate-400 font-semibold mb-4">
                      {t.skillsTitle}
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {member.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-4 py-2 text-sm font-semibold rounded-xl bg-emerald-400/10 text-emerald-300 border border-emerald-400/20 shadow-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-200 flex items-center justify-between">
                  <a
                    href={member.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold rounded-xl transition-all shadow-lg"
                  >
                    <span>{t.openExternal}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button
                    onClick={() => setActiveTab('iframe')}
                    className="px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-white font-semibold rounded-xl transition-colors"
                  >
                    {language === 'id' ? 'Kembali ke Pratinjau' : 'Back to Preview'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
