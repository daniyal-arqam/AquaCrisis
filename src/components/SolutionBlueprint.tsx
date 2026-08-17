import React, { useState } from 'react';
import { Lightbulb, Sun, Users, Radio, CheckCircle, Cpu, Zap, Droplets, ChevronRight } from 'lucide-react';

export const SolutionBlueprint: React.FC = () => {
  const [activeTechTab, setActiveTechTab] = useState<'ro' | 'solar' | 'iot'>('ro');

  const steps = [
    {
      step: '01',
      icon: Radio,
      title: 'Testing & Mapping',
      subtitle: 'Real-time Contaminant Pinpointing',
      description: 'Deploying IoT-connected water quality sensors across rural groundwater aquifers to detect arsenic, salinity, and microbial spikes in real time.',
      highlights: ['Arsenic & Heavy Metal Detection', 'Community Testing Kits', 'GIS Risk Heatmap']
    },
    {
      step: '02',
      icon: Sun,
      title: 'Solar Filtration Hubs',
      subtitle: 'Off-Grid Reverse Osmosis Kiosks',
      description: 'Building 100% solar-powered Reverse Osmosis and Ultrafiltration kiosks that run reliably without reliance on Pakistan’s unstable power grid.',
      highlights: ['10,000 to 25,000 Liters/Day', 'Off-grid Battery Storage', '99.9% Pathogen Removal']
    },
    {
      step: '03',
      icon: Users,
      title: 'Community Management',
      subtitle: 'Local Ownership & Stewardship',
      description: 'Training local women and youth technicians as station operators and water safety stewards to ensure decade-long operational sustainability.',
      highlights: ['Women Tech Apprenticeships', 'Micro-Maintenance Fund', 'Zero Cost for Villagers']
    }
  ];

  return (
    <section id="solution" className="py-20 bg-[#050b14] relative border-b border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-3">
            <Lightbulb className="w-3.5 h-3.5" />
            <span>Sustainable Engineering</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-[#Space_Grotesk]">
            The Solution Blueprint
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            A three-pillar model engineered specifically for rural Pakistan’s harsh climate, saline groundwater, and off-grid power challenges.
          </p>
        </div>

        {/* 3 Step Blueprint Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {steps.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-3xl bg-slate-900 border border-cyan-500/20 hover:border-cyan-400/60 p-8 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group shadow-xl relative overflow-hidden"
              >
                {/* Background Ambient Glow */}
                <div className="absolute top-0 right-0 w-28 h-28 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-400/20 transition-all pointer-events-none" />

                <div>
                  {/* Step Number & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-mono font-extrabold text-cyan-400 bg-cyan-950 border border-cyan-500/30 px-3 py-1 rounded-full">
                      STEP {item.step}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors font-[#Space_Grotesk]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-cyan-400 font-semibold mb-4 uppercase tracking-wider">
                    {item.subtitle}
                  </p>

                  <p className="text-slate-300 text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Highlights List */}
                <ul className="space-y-2 pt-4 border-t border-white/10 text-xs text-slate-200">
                  {item.highlights.map((hl) => (
                    <li key={hl} className="flex items-center gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Technical Deep Dive Specs Tabs */}
        <div className="rounded-3xl bg-slate-900/60 border border-cyan-500/30 p-6 sm:p-8 backdrop-blur-md">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 pb-6 border-b border-white/10">
            <div className="flex items-center gap-2 text-white font-bold text-lg font-[#Space_Grotesk]">
              <Cpu className="w-5 h-5 text-cyan-400" />
              <span>Technology Architecture Deep Dive</span>
            </div>

            {/* Spec Tabs */}
            <div className="flex items-center gap-2 bg-[#050b14] p-1 rounded-xl border border-white/10">
              <button
                onClick={() => setActiveTechTab('ro')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTechTab === 'ro'
                    ? 'bg-cyan-500 text-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                RO Filtration
              </button>
              <button
                onClick={() => setActiveTechTab('solar')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTechTab === 'solar'
                    ? 'bg-cyan-500 text-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Solar Power
              </button>
              <button
                onClick={() => setActiveTechTab('iot')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeTechTab === 'iot'
                    ? 'bg-cyan-500 text-black shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                IoT Telemetry
              </button>
            </div>
          </div>

          {/* Tab Content Display */}
          {activeTechTab === 'ro' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-slate-300 text-xs leading-relaxed animate-fade-in">
              <div className="p-4 rounded-xl bg-[#050b14] border border-white/5">
                <span className="font-bold text-cyan-300 text-sm block mb-1">0.0001 Micron RO Membrane</span>
                Strips dissolved arsenic ions, heavy fluoride, pesticides, and high sodium brackish salts at molecular scale.
              </div>
              <div className="p-4 rounded-xl bg-[#050b14] border border-white/5">
                <span className="font-bold text-cyan-300 text-sm block mb-1">UV Germicidal Reactor</span>
                Dual-stage ultraviolet radiation neutralizes 99.99% of bacteria, viruses, cholera, and amoebic cysts without chemical taste.
              </div>
              <div className="p-4 rounded-xl bg-[#050b14] border border-white/5">
                <span className="font-bold text-cyan-300 text-sm block mb-1">Multi-Grade Sand & Carbon</span>
                Pre-filtration bed removes silt, turbid suspended particles, organic odor, and industrial chlorine before RO pass.
              </div>
            </div>
          )}

          {activeTechTab === 'solar' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-slate-300 text-xs leading-relaxed animate-fade-in">
              <div className="p-4 rounded-xl bg-[#050b14] border border-white/5">
                <span className="font-bold text-cyan-300 text-sm block mb-1">5.5 kW Monocrystalline Array</span>
                High-efficiency solar PV arrays optimized for intense Thar Desert and Southern Punjab solar radiance.
              </div>
              <div className="p-4 rounded-xl bg-[#050b14] border border-white/5">
                <span className="font-bold text-cyan-300 text-sm block mb-1">LiFePO4 Storage Bank</span>
                Industrial Lithium Iron Phosphate batteries provide 8+ hours of nighttime purified water dispensation capability.
              </div>
              <div className="p-4 rounded-xl bg-[#050b14] border border-white/5">
                <span className="font-bold text-cyan-300 text-sm block mb-1">Off-Grid Inverter Engine</span>
                Resistant to extreme heat up to 52°C with automated thermal management cooling systems.
              </div>
            </div>
          )}

          {activeTechTab === 'iot' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-slate-300 text-xs leading-relaxed animate-fade-in">
              <div className="p-4 rounded-xl bg-[#050b14] border border-white/5">
                <span className="font-bold text-cyan-300 text-sm block mb-1">Live TDS Sensor Probe</span>
                Transmits real-time PPM purity readings every 15 minutes to our central dashboard to prevent membrane failure.
              </div>
              <div className="p-4 rounded-xl bg-[#050b14] border border-white/5">
                <span className="font-bold text-cyan-300 text-sm block mb-1">Flow Meter Dispensing</span>
                Calibrates daily volume yield metrics and alerts technician teams when filter backwashing is due.
              </div>
              <div className="p-4 rounded-xl bg-[#050b14] border border-white/5">
                <span className="font-bold text-cyan-300 text-sm block mb-1">Automated Shutoff Valve</span>
                Instantly locks water outlet if water purity falls below WHO international safe drinking thresholds.
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
