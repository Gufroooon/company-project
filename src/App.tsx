import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { BackgroundEffects } from './components/BackgroundEffects';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Team } from './components/Team';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function MainContent() {
  const { theme } = useTheme();

  return (
    <div className={`relative min-h-screen transition-colors duration-300 overflow-x-hidden ${
      theme === 'dark'
        ? 'bg-[#102018] text-slate-100 selection:bg-emerald-500 selection:text-white'
        : 'bg-white text-slate-900 selection:bg-emerald-300 selection:text-emerald-950'
    }`}>
      {/* Ambient Background Grid & Noise */}
      <BackgroundEffects />

      {/* Sticky Floating Navbar */}
      <Navbar />

      {/* Streamlined Main Content Sections */}
      <main className="relative z-10">
        <Hero />
        <Services />
        <About />
        <Team />
        <Contact />
      </main>

      {/* Modern Footer */}
      <Footer />
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <MainContent />
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
