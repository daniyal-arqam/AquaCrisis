import React from 'react';
import { Droplet, Heart, Send, ExternalLink, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#030710] border-t border-cyan-500/20 text-slate-400 py-16 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Brand & Purpose */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 p-0.5">
                <div className="w-full h-full bg-[#080f1a] rounded-[6px] flex items-center justify-center">
                  <Droplet className="w-4 h-4 text-cyan-400 fill-cyan-400/20" />
                </div>
              </div>
              <span className="font-extrabold text-xl tracking-wider text-white uppercase font-[#Space_Grotesk]">
                AQUA CRISIS
              </span>
            </div>

            <p className="text-slate-300 leading-relaxed text-sm max-w-md">
              A national awareness and engineering movement dedicated to eradicating waterborne disease and bringing clean, solar-filtered drinking water to 29 million Pakistanis.
            </p>

            <div className="flex items-center gap-2 text-cyan-400 font-semibold pt-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Verifiable data supported by PCRWR, UNICEF & WHO reports.</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-sm font-[#Space_Grotesk]">
              Campaign Navigation
            </h4>
            <ul className="space-y-2 text-slate-300">
              <li><a href="#crisis" className="hover:text-cyan-400 transition-colors">The Crisis Overview</a></li>
              <li><a href="#stats" className="hover:text-cyan-400 transition-colors">National Reality Statistics</a></li>
              <li><a href="#story" className="hover:text-cyan-400 transition-colors">Parveen&apos;s Story</a></li>
              <li><a href="#map" className="hover:text-cyan-400 transition-colors">Solar Hubs Map Network</a></li>
              <li><a href="#solution" className="hover:text-cyan-400 transition-colors">Engineering Blueprint</a></li>
              <li><a href="#calculator" className="hover:text-cyan-400 transition-colors">Impact Estimator</a></li>
            </ul>
          </div>

          {/* Col 3: Newsletter */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-sm font-[#Space_Grotesk]">
              Field Dispatch Newsletter
            </h4>
            <p className="text-slate-300">
              Receive monthly field logs on newly installed solar RO stations and community health impact metrics.
            </p>

            <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed to field dispatch updates!'); }} className="flex gap-2">
              <input
                type="email"
                required
                placeholder="Enter email address"
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#080f1a] border border-cyan-500/20 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold uppercase tracking-wider"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400 text-[11px]">
          <p>© {new Date().getFullYear()} AQUA CRISIS Initiative. Built for Pakistan Clean Water Awareness.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for rural communities across Pakistan</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
