import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, ExternalLink } from 'lucide-react';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { TEAM_MEMBERS } from '../data/mockData';
import type { TeamMember } from '../types';
import { translations } from '../data/translations';
import { PortfolioModal } from './PortfolioModal';

export const Team: React.FC = () => {
  const { language } = useLanguage();
  const { theme } = useTheme();
  const t = translations[language].team;

  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenPortfolio = (member: TeamMember) => {
    setSelectedMember(member);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedMember(null);
  };

  return (
    <section id="team" className="py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <span className={`px-4 py-1.5 rounded-full font-mono text-xs font-bold uppercase tracking-widest border ${
            theme === 'dark'
              ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
              : 'bg-cyan-50 text-cyan-700 border-cyan-200'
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

        {/* Display EXACTLY 3 Team Member Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {TEAM_MEMBERS.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className={`rounded-3xl border transition-all duration-300 p-8 flex flex-col items-center text-center group hover:-translate-y-1.5 relative overflow-hidden shadow-xl ${
                theme === 'dark'
                  ? 'glass-card bg-slate-900/90 border-white/15 hover:border-blue-500/50 text-white'
                  : 'bg-white border-slate-200 hover:border-blue-500/50 text-slate-900 shadow-slate-200/50'
              }`}
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-blue-600 via-cyan-400 to-indigo-600 opacity-80 group-hover:h-3 transition-all" />

              {/* Large Circular Profile Photo */}
              <div className="relative mb-6 mt-2">
                <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full p-1 bg-gradient-to-tr from-blue-500 via-cyan-400 to-indigo-600 shadow-xl group-hover:scale-105 transition-transform">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover border-2 border-slate-900 dark:border-slate-900 light:border-white"
                  />
                </div>
                <div className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-emerald-500 border-4 border-slate-900 dark:border-slate-900 light:border-white shadow-md" title="Active & Available" />
              </div>

              {/* Member Full Name */}
              <h3 className="font-heading font-bold text-2xl text-slate-900 dark:text-white tracking-tight mb-1">
                {member.name}
              </h3>

              {/* Member Role */}
              <div className={`text-xs font-mono font-bold uppercase tracking-wider mb-4 px-3 py-1 rounded-full border ${
                theme === 'dark'
                  ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
                  : 'bg-cyan-50 text-cyan-700 border-cyan-200'
              }`}>
                {member.role[language]}
              </div>

              {/* Member Bio Description */}
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
                {member.bio[language]}
              </p>

              {/* Skill Tags */}
              <div className="flex flex-wrap justify-center gap-1.5 mb-8">
                {member.skills.slice(0, 3).map((skill, idx) => (
                  <span
                    key={idx}
                    className={`px-2.5 py-1 text-[10px] font-mono font-semibold rounded-lg border ${
                      theme === 'dark'
                        ? 'bg-slate-950/80 text-slate-300 border-white/5'
                        : 'bg-slate-100 text-slate-700 border-slate-200'
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Social Icons */}
              <div className="flex items-center space-x-3 mb-8">
                {member.socials.github && (
                  <a
                    href={member.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2.5 rounded-xl border transition-colors ${
                      theme === 'dark'
                        ? 'bg-slate-950/60 text-slate-400 hover:text-white hover:bg-blue-600 border-white/5'
                        : 'bg-slate-100 text-slate-600 hover:text-white hover:bg-blue-600 border-slate-200'
                    }`}
                    aria-label="GitHub Profile"
                  >
                    <FaGithub className="w-4 h-4" />
                  </a>
                )}
                {member.socials.linkedin && (
                  <a
                    href={member.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2.5 rounded-xl border transition-colors ${
                      theme === 'dark'
                        ? 'bg-slate-950/60 text-slate-400 hover:text-white hover:bg-blue-600 border-white/5'
                        : 'bg-slate-100 text-slate-600 hover:text-white hover:bg-blue-600 border-slate-200'
                    }`}
                    aria-label="LinkedIn Profile"
                  >
                    <FaLinkedin className="w-4 h-4" />
                  </a>
                )}
                {member.socials.twitter && (
                  <a
                    href={member.socials.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2.5 rounded-xl border transition-colors ${
                      theme === 'dark'
                        ? 'bg-slate-950/60 text-slate-400 hover:text-white hover:bg-blue-600 border-white/5'
                        : 'bg-slate-100 text-slate-600 hover:text-white hover:bg-blue-600 border-slate-200'
                    }`}
                    aria-label="Twitter Profile"
                  >
                    <FaTwitter className="w-4 h-4" />
                  </a>
                )}
                {member.socials.website && (
                  <a
                    href={member.socials.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2.5 rounded-xl border transition-colors ${
                      theme === 'dark'
                        ? 'bg-slate-950/60 text-slate-400 hover:text-white hover:bg-blue-600 border-white/5'
                        : 'bg-slate-100 text-slate-600 hover:text-white hover:bg-blue-600 border-slate-200'
                    }`}
                    aria-label="Personal Website"
                  >
                    <Globe className="w-4 h-4" />
                  </a>
                )}
              </div>

              {/* View Portfolio Button */}
              <button
                onClick={() => handleOpenPortfolio(member)}
                className="w-full py-3.5 px-6 bg-blue-600 hover:bg-blue-500 text-white font-heading font-bold text-sm rounded-2xl shadow-lg hover:shadow-blue-500/30 transition-all flex items-center justify-center space-x-2 border border-blue-400/30 group-hover:scale-[1.02]"
              >
                <span>{t.viewPortfolio}</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Modern Animated Glassmorphic Portfolio Modal */}
      <PortfolioModal
        member={selectedMember}
        isOpen={modalOpen}
        onClose={handleCloseModal}
      />
    </section>
  );
};
