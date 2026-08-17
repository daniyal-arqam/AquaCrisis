import React, { useState, useEffect } from 'react';
import { Droplet, Menu, X, ArrowRight, ShieldAlert, Sparkles, HeartHandshake } from 'lucide-react';

interface HeaderBannerProps {
  onOpenAiAssistant: () => void;
}

export const HeaderBanner: React.FC<HeaderBannerProps> = ({ onOpenAiAssistant }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'The Crisis', href: '#crisis' },
    { label: 'Impact', href: '#stats' },
    { label: "Parveen's Story", href: '#story' },
    { label: 'Solutions', href: '#solution' },
    { label: 'Water Map', href: '#map' },
    { label: 'Calculator', href: '#calculator' },
    { label: 'Take Action', href: '#commit' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Crisis Notice Bar */}
      <div className="bg-gradient-to-r from-cyan-950 via-slate-900 to-cyan-950 border-b border-cyan-500/20 py-2 px-4 text-xs sm:text-sm text-cyan-200/90 text-center flex items-center justify-center gap-2">
        <ShieldAlert className="w-4 h-4 text-cyan-400 shrink-0 animate-pulse" />
        <span>
          <strong className="text-white font-semibold">29 Million Pakistanis</strong> Drink Contaminated Water Every Day.
        </span>
        <a
          href="#stats"
          className="inline-flex items-center gap-1 font-medium text-cyan-400 hover:text-cyan-300 underline underline-offset-2 ml-1"
        >
          See The Reality <ArrowRight className="w-3 h-3" />
        </a>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`w-full transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[#050B14]/90 backdrop-blur-md border-cyan-500/20 shadow-lg shadow-cyan-950/40 py-3'
            : 'bg-[#050B14]/60 backdrop-blur-sm border-white/10 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 p-0.5 shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-400/40 transition-shadow">
              <div className="w-full h-full bg-[#080f1a] rounded-[10px] flex items-center justify-center">
                <Droplet className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform fill-cyan-400/20" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl sm:text-2xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-cyan-200 uppercase font-[#Space_Grotesk]">
                  AQUA CRISIS
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-widest text-cyan-400/80 font-medium">
                Pakistan Clean Water Movement
              </p>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-slate-300 hover:text-cyan-400 transition-colors relative py-1 hover:after:w-full after:w-0 after:h-0.5 after:bg-cyan-400 after:absolute after:bottom-0 after:left-0 after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenAiAssistant}
              className="px-3 py-2 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 hover:text-white hover:bg-cyan-900/50 hover:border-cyan-400 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
              title="Ask Aqua Crisis AI Assistant"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin-slow" />
              <span>AI Specialist</span>
            </button>

            <a
              href="#commit"
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold text-xs sm:text-sm tracking-wide shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40 transition-all flex items-center gap-1.5"
            >
              <HeartHandshake className="w-4 h-4" />
              <span>Join Movement</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenAiAssistant}
              className="p-2 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-xs flex items-center gap-1"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#080f1a] border-b border-cyan-500/30 px-4 py-6 shadow-2xl animate-fade-in">
          <nav className="flex flex-col gap-4 text-base font-medium">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-200 hover:text-cyan-400 transition-colors py-1 border-b border-white/5"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-3">
              <a
                href="#commit"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-bold text-sm tracking-wide shadow-md"
              >
                Join Movement
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
