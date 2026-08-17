import React from 'react';
import { WaterRippleCanvas } from './WaterRippleCanvas';
import { ArrowRight, BookOpen, Activity, Droplets, MapPin, ShieldCheck } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-[#050b14] border-b border-cyan-500/10 py-16 lg:py-24">
      {/* Interactive Water Ripple Canvas Effect */}
      <WaterRippleCanvas />

      {/* Hero Dark Overlay Image background texture */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none mix-blend-luminosity"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=1920&q=80')`,
        }}
      />

      {/* Radial Gradient Ambient Lighting */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050b14] via-[#050b14]/70 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Urgent Crisis Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs sm:text-sm font-semibold tracking-wide shadow-lg shadow-cyan-900/30 mb-8 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span>NATIONAL EMERGENCY • PAKISTAN CLEAN WATER INITIATIVE</span>
        </div>

        {/* Hero Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.1] mb-6 max-w-4xl font-[#Space_Grotesk]">
          29 Million Pakistanis Drink{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-400 underline decoration-cyan-500/40 decoration-wavy">
            Contaminated Water
          </span>{' '}
          Every Day.
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-slate-300 max-w-3xl leading-relaxed mb-10 font-normal">
          In rural Pakistan, access to clean drinking water is not a basic human right—it&apos;s a daily, grueling struggle. Explore the stark reality, witness their stories, and help build off-grid solar filtration hubs.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-16">
          <a
            href="#commit"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-teal-400 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-base tracking-wide shadow-xl shadow-cyan-500/30 hover:shadow-cyan-400/50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <span>Join The Movement</span>
            <ArrowRight className="w-5 h-5" />
          </a>

          <a
            href="#story"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-cyan-500/30 hover:border-cyan-400 text-slate-100 font-bold text-base tracking-wide backdrop-blur-md transition-all flex items-center justify-center gap-2 group"
          >
            <BookOpen className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span>Read Their Story</span>
          </a>
        </div>

        {/* Live Metrics Ticker Bar */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-cyan-500/20 max-w-4xl">
          <div className="p-4 rounded-xl bg-slate-900/50 border border-cyan-500/20 backdrop-blur-md flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shrink-0 text-cyan-400">
              <Droplets className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-white font-[#Space_Grotesk]">482,910 L</p>
              <p className="text-xs text-cyan-300/80 font-medium">Purified Clean Water Today</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/50 border border-cyan-500/20 backdrop-blur-md flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shrink-0 text-cyan-400">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-white font-[#Space_Grotesk]">142 Hubs</p>
              <p className="text-xs text-cyan-300/80 font-medium">Active Solar RO Stations</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/50 border border-cyan-500/20 backdrop-blur-md flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center shrink-0 text-cyan-400">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl font-extrabold text-white font-[#Space_Grotesk]">89 Villages</p>
              <p className="text-xs text-cyan-300/80 font-medium">Rural Hamlets Transformed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
