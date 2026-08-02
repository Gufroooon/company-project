import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, ExternalLink } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import type { TeamMember } from '../types';
import { translations } from '../data/translations';
import { PortfolioModal } from './PortfolioModal';

import farrasImg from "../assets/team/farras.jpg";
import gufronImg from "../assets/team/gufron.jpg";
import member3Img from "../assets/team/khalid.jpg";

const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: "Farras Ghalyandra",
    image: farrasImg,
    role: {
      id: "Pengembang Website",
      en: "Website Developer"
    },
    bio: {
      id: "Membangun website yang cepat, rapi, dan nyaman dibuka dari HP maupun laptop.",
      en: "Builds fast, clean websites that work comfortably on phones and laptops."
    },
    skills: ["Website", "SEO Dasar", "WhatsApp"],
    socials: {
      github: "https://github.com/ghalyandraf",
      linkedin: "https://www.linkedin.com/in/farras-ghalyandra-644304387/",
      instagram: "https://instagram.com/farrasss1",
      website: "https://portfolio-farras.pages.dev/"
    },
    portfolioUrl: "https://portfolio-farras.pages.dev/"
  },
  {
    id: '2',
    name: "Gufron Wicaksono",
    image: gufronImg,
    role: {
      id: "Desainer Tampilan",
      en: "Website Designer"
    },
    bio: {
      id: "Merancang tampilan website agar informasi usaha mudah dibaca dan terlihat profesional.",
      en: "Designs website pages so business information is easy to read and looks professional."
    },
    skills: ["Desain", "Konten", "Brand"],
    socials: {
      github: "https://github.com/Gufroooon",
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com",
      website: "https://portogufron.vercel.app/"
    },
    portfolioUrl: "https://portogufron.vercel.app/"
  },
  {
    id: '3',
    name: "Mohammad Ibnu Khalid",
    image: member3Img,
    role: {
      id: "Spesialis Konten Website",
      en: "Website Content Specialist"
    },
    bio: {
      id: "Membantu menyusun struktur halaman, katalog, dan kalimat promosi yang mudah dipahami pelanggan.",
      en: "Helps organize page structure, catalog content, and clear promotional copy."
    },
    skills: ["Katalog", "Copywriting", "Promosi"],
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com",
      website: "https://example.com"
    },
    portfolioUrl: "https://example.com"
  }
];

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
      <section id="team" className="py-20 px-4 sm:px-6 lg:px-8">      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <span
            className={`px-4 py-1.5 rounded-full font-mono text-xs font-bold uppercase tracking-widest border ${
              theme === 'dark'
                ? 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20'
                : 'bg-emerald-50 text-emerald-700 border-emerald-200'
            }`}
          >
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
          {teamMembers.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className={`rounded-3xl border transition-all duration-300 p-8 flex flex-col items-center text-center group hover:-translate-y-1.5 relative overflow-hidden shadow-xl ${
                theme === 'dark'
                  ? 'glass-card bg-slate-900/90 border-white/15 hover:border-emerald-400/50 text-white'
                  : 'bg-white border-emerald-100 hover:border-emerald-300 text-slate-900 shadow-emerald-100/60'
              }`}
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-emerald-500 via-green-300 to-lime-300 opacity-80 group-hover:h-3 transition-all" />

              {/* Large Circular Profile Photo */}
              <div className="relative mb-6 mt-2">
                <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full p-1 bg-gradient-to-tr from-emerald-500 via-green-300 to-lime-300 shadow-xl group-hover:scale-105 transition-transform duration-300">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover border-2 border-white dark:border-slate-900"
                  />
                </div>
                <div
                  className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-emerald-500 border-4 border-white dark:border-slate-900 shadow-md"
                  title="Active & Available"
                />
              </div>

              {/* Member Full Name */}
              <h3 className="font-heading font-bold text-2xl text-slate-900 dark:text-white tracking-tight mb-1">
                {member.name}
              </h3>

              {/* Member Role */}
              <div
                className={`text-xs font-mono font-bold uppercase tracking-wider mb-4 px-3 py-1 rounded-full border ${
                  theme === 'dark'
                    ? 'bg-emerald-400/10 text-emerald-300 border-emerald-400/20'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                }`}
              >
                {member.role[language]}
              </div>

              {/* Member Bio Description */}
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
                {member.bio[language]}
              </p>

              {/* Skill Tags */}
              <div className="flex flex-wrap justify-center gap-1.5 mb-8">
                {member.skills.slice(0, 3).map((skill) => (
                  <span
                    key={skill}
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
                    className={`p-2.5 rounded-xl border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                      theme === 'dark'
                        ? 'bg-slate-950/60 text-slate-400 hover:text-white hover:bg-emerald-500 border-white/5'
                        : 'bg-emerald-50 text-slate-600 hover:text-white hover:bg-emerald-500 border-emerald-100'
                    }`}
                    aria-label={`${member.name} GitHub Profile`}
                  >
                    <FaGithub className="w-4 h-4" />
                  </a>
                )}
                {member.socials.linkedin && (
                  <a
                    href={member.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2.5 rounded-xl border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                      theme === 'dark'
                        ? 'bg-slate-950/60 text-slate-400 hover:text-white hover:bg-emerald-500 border-white/5'
                        : 'bg-emerald-50 text-slate-600 hover:text-white hover:bg-emerald-500 border-emerald-100'
                    }`}
                    aria-label={`${member.name} LinkedIn Profile`}
                  >
                    <FaLinkedin className="w-4 h-4" />
                  </a>
                )}
                {member.socials.instagram && (
                  <a
                    href={member.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2.5 rounded-xl border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                      theme === 'dark'
                        ? 'bg-slate-950/60 text-slate-400 hover:text-white hover:bg-emerald-500 border-white/5'
                        : 'bg-emerald-50 text-slate-600 hover:text-white hover:bg-emerald-500 border-emerald-100'
                    }`}
                    aria-label={`${member.name} Instagram Profile`}
                  >
                    <FaInstagram className="w-4 h-4" />
                  </a>
                )}
                {member.socials.website && (
                  <a
                    href={member.socials.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2.5 rounded-xl border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                      theme === 'dark'
                        ? 'bg-slate-950/60 text-slate-400 hover:text-white hover:bg-emerald-500 border-white/5'
                        : 'bg-emerald-50 text-slate-600 hover:text-white hover:bg-emerald-500 border-emerald-100'
                    }`}
                    aria-label={`${member.name} Personal Website`}
                  >
                    <Globe className="w-4 h-4" />
                  </a>
                )}
              </div>

              {/* View Portfolio Button */}
              <button
                onClick={() => handleOpenPortfolio(member)}
                className="w-full mt-auto py-3.5 px-6 bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-white font-heading font-bold text-sm rounded-2xl shadow-lg hover:shadow-emerald-300/40 transition-all flex items-center justify-center space-x-2 border border-emerald-300/50 group-hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2"
              >
                <span>{t.viewPortfolio}</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modern Animated Glassmorphic Portfolio Modal */}
      <PortfolioModal isOpen={modalOpen} member={selectedMember} onClose={handleCloseModal} />
    </section>
  );
};
