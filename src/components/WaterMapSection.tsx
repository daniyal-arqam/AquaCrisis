import React, { useState } from 'react';
import { WATER_HUBS } from '../data/mockData';
import { WaterHub } from '../types';
import { MapPin, Activity, CheckCircle2, Clock, Filter, Droplets, ArrowUpRight, Search, ShieldCheck } from 'lucide-react';

export const WaterMapSection: React.FC = () => {
  const [selectedProvince, setSelectedProvince] = useState<string>('All');
  const [selectedHub, setSelectedHub] = useState<WaterHub | null>(WATER_HUBS[0]);
  const [searchQuery, setSearchQuery] = useState('');

  const provinces = ['All', 'Sindh', 'Punjab', 'Balochistan', 'Khyber Pakhtunkhwa', 'Gilgit-Baltistan'];

  const filteredHubs = WATER_HUBS.filter((hub) => {
    const matchesProvince = selectedProvince === 'All' || hub.province === selectedProvince;
    const matchesSearch =
      hub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hub.district.toLowerCase().includes(searchQuery.toLowerCase()) ||
      hub.primaryContaminant.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesProvince && matchesSearch;
  });

  return (
    <section id="map" className="py-20 bg-[#080f1a] relative border-b border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-3">
            <MapPin className="w-3.5 h-3.5" />
            <span>Interactive Clean Water Network</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-[#Space_Grotesk]">
            Solar Filtration Hubs Map
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            Track live operational telemetry, total dissolved solids (TDS) reduction, and daily beneficiaries served across Pakistan’s most vulnerable water basins.
          </p>
        </div>

        {/* Search & Province Filter Tabs */}
        <div className="mb-10 flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-900/80 p-4 rounded-2xl border border-white/10">
          {/* Province Filter Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            <Filter className="w-4 h-4 text-cyan-400 shrink-0 ml-2 mr-1" />
            {provinces.map((prov) => (
              <button
                key={prov}
                onClick={() => setSelectedProvince(prov)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                  selectedProvince === prov
                    ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/20'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {prov}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search district, hub, contaminant..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#050b14] border border-cyan-500/20 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>

        {/* Map & Detail Panel Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Visual Interactive Map Graphic (Left 7 Cols) */}
          <div className="lg:col-span-7 rounded-3xl bg-[#050b14] border border-cyan-500/30 p-6 relative overflow-hidden shadow-2xl min-h-[480px] flex flex-col justify-between">
            {/* Background Grid Pattern & Water Topography Lines */}
            <div className="absolute inset-0 bg-[radial-gradient(#00e5ff_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />
            <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Map Header Overlay */}
            <div className="relative z-10 flex items-center justify-between mb-4 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-semibold">Live Stations Network</span>
              </div>
              <span className="text-xs font-mono text-cyan-400 font-bold">
                Showing {filteredHubs.length} Active Locations
              </span>
            </div>

            {/* Map Canvas Visual Area */}
            <div className="relative z-10 my-auto h-[360px] w-full rounded-2xl bg-[#080f1a]/80 border border-cyan-500/10 p-4 relative overflow-hidden flex items-center justify-center">
              {/* Pakistan Outline Visual Graphic */}
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full opacity-30 stroke-cyan-500 fill-cyan-950/20 pointer-events-none"
              >
                {/* Simplified geographic shape path for Pakistan bounds */}
                <path
                  d="M20,70 Q10,80 15,85 T35,85 T40,60 T45,40 T60,20 T65,10 T55,25 T38,35 T20,70 Z"
                  strokeWidth="0.5"
                  strokeDasharray="2 2"
                />
              </svg>

              {/* Station Pins */}
              {filteredHubs.map((hub) => {
                const isSelected = selectedHub?.id === hub.id;
                return (
                  <button
                    key={hub.id}
                    onClick={() => setSelectedHub(hub)}
                    style={{ left: `${hub.coordinates.x}%`, top: `${hub.coordinates.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all group z-20 ${
                      isSelected ? 'scale-125 z-30' : 'hover:scale-110'
                    }`}
                  >
                    <div
                      className={`relative p-2 rounded-full border transition-all flex items-center justify-center shadow-lg ${
                        isSelected
                          ? 'bg-cyan-400 text-black border-white shadow-cyan-400/50 ring-4 ring-cyan-400/30'
                          : hub.status === 'Active'
                          ? 'bg-cyan-950 text-cyan-300 border-cyan-400 hover:bg-cyan-900'
                          : 'bg-slate-900 text-amber-400 border-amber-500/40'
                      }`}
                    >
                      <Droplets className="w-4 h-4" />
                      {/* Pulse effect for active stations */}
                      {hub.status === 'Active' && (
                        <span className="absolute inset-0 rounded-full bg-cyan-400/30 animate-ping pointer-events-none" />
                      )}
                    </div>

                    {/* Tooltip Label */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1 bg-black/90 text-[10px] text-white rounded whitespace-nowrap pointer-events-none border border-cyan-500/30 font-bold z-40">
                      {hub.name} ({hub.province})
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Map Footer Legend */}
            <div className="relative z-10 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" /> Active Solar Hub
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> Under Construction
                </span>
              </div>
              <span className="text-[11px]">Click pins to load station telemetry</span>
            </div>
          </div>

          {/* Right Column: Station Details Panel (Right 5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {selectedHub ? (
              <div className="rounded-3xl bg-slate-900 border border-cyan-500/30 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
                {/* Header Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-md bg-cyan-950 border border-cyan-500/30 text-cyan-300 text-xs font-bold uppercase">
                    {selectedHub.province} Province
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1 ${
                      selectedHub.status === 'Active'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                        : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                    }`}
                  >
                    <Activity className="w-3 h-3" />
                    {selectedHub.status}
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-white mb-2 font-[#Space_Grotesk]">
                  {selectedHub.name}
                </h3>
                <p className="text-xs text-slate-400 font-mono mb-6">
                  District: {selectedHub.district} • Commissioned {selectedHub.installedYear}
                </p>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="p-3.5 rounded-xl bg-[#050b14] border border-white/5">
                    <p className="text-[10px] uppercase font-medium text-slate-400">Daily Clean Water</p>
                    <p className="text-xl font-black text-cyan-300 font-mono mt-1">
                      {selectedHub.dailyYieldLiters.toLocaleString()} L
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#050b14] border border-white/5">
                    <p className="text-[10px] uppercase font-medium text-slate-400">Beneficiaries</p>
                    <p className="text-xl font-black text-white font-mono mt-1">
                      {selectedHub.beneficiariesCount.toLocaleString()} People
                    </p>
                  </div>
                </div>

                {/* TDS Water Quality Transformation Progress Bar */}
                <div className="p-4 rounded-xl bg-[#050b14] border border-cyan-500/20 mb-6">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-slate-300 font-medium">TDS Purifying Efficiency</span>
                    <span className="text-cyan-400 font-mono font-bold">
                      {Math.round(((selectedHub.tdsBefore - selectedHub.tdsAfter) / selectedHub.tdsBefore) * 100)}% Pure
                    </span>
                  </div>

                  <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden flex">
                    <div
                      style={{
                        width: `${100 - ((selectedHub.tdsBefore - selectedHub.tdsAfter) / selectedHub.tdsBefore) * 100}%`,
                      }}
                      className="bg-rose-500 h-full"
                      title="Contaminant Removed"
                    />
                    <div className="flex-1 bg-cyan-400 h-full" title="Clean Drinking Water" />
                  </div>

                  <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-2">
                    <span>Raw Input: {selectedHub.tdsBefore} PPM</span>
                    <span className="text-cyan-300 font-bold">Filtered: {selectedHub.tdsAfter} PPM</span>
                  </div>
                </div>

                {/* Contaminant Targeted */}
                <div className="mb-6">
                  <p className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-1">
                    Primary Hazard Neutralized
                  </p>
                  <p className="text-sm font-semibold text-rose-300 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-cyan-400" />
                    {selectedHub.primaryContaminant}
                  </p>
                </div>

                {/* Action CTA */}
                <a
                  href="#commit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-extrabold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
                >
                  <span>Sponsor Station Expansion</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            ) : (
              <div className="p-8 rounded-2xl bg-slate-900 border border-white/10 text-center text-slate-400 text-sm">
                Select a station pin on the map to load telemetry details.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
