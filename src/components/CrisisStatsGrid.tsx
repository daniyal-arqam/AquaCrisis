import React, { useState } from 'react';
import { CRISIS_STATISTICS } from '../data/mockData';
import { StatisticCardData } from '../types';
import { AlertCircle, ExternalLink, X, FileText, CheckCircle2, ChevronRight, BarChart3 } from 'lucide-react';

export const CrisisStatsGrid: React.FC = () => {
  const [selectedStat, setSelectedStat] = useState<StatisticCardData | null>(null);

  return (
    <section id="stats" className="py-20 bg-[#080f1a] relative border-b border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-3">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Verifiable National Data</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-[#Space_Grotesk]">
            The Reality in Numbers
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            Official findings from international health bodies and national research councils document an unprecedented water safety emergency across Pakistan.
          </p>
        </div>

        {/* 3 Statistic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CRISIS_STATISTICS.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-2xl bg-slate-900/80 border border-cyan-500/20 hover:border-cyan-400/60 p-8 shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden"
            >
              {/* Subtle Ambient Background Gradient */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-400/20 transition-all pointer-events-none" />

              <div>
                {/* Source Badge */}
                <div className="flex items-center justify-between mb-6">
                  <span className="px-3 py-1 rounded-md bg-cyan-950 border border-cyan-500/30 text-cyan-300 text-xs font-bold uppercase tracking-wider">
                    {item.source}
                  </span>
                  <FileText className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                </div>

                {/* Big Stat Number */}
                <div className="text-5xl sm:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-cyan-400 mb-4 font-[#Space_Grotesk]">
                  {item.stat}
                </div>

                {/* Card Title */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              {/* Action Button to inspect deeper stats */}
              <button
                onClick={() => setSelectedStat(item)}
                className="w-full mt-auto pt-4 border-t border-white/10 text-xs font-bold text-cyan-400 group-hover:text-cyan-300 flex items-center justify-between transition-colors"
              >
                <span>View Regional Breakdown & Findings</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

        {/* Source Citation Footer note */}
        <div className="mt-12 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
          <AlertCircle className="w-4 h-4 text-cyan-400" />
          <span>
            Data compiled from PCRWR National Water Quality Monitoring Report, UNICEF WASH Reports, and WHO Country Profiles.
          </span>
        </div>
      </div>

      {/* Modal for Deep Data Breakdown */}
      {selectedStat && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-2xl bg-[#080f1a] border border-cyan-500/40 rounded-2xl p-6 sm:p-8 shadow-2xl text-left overflow-hidden">
            {/* Close Button */}
            <button
              onClick={() => setSelectedStat(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-md bg-cyan-950 border border-cyan-500/40 text-cyan-300 text-xs font-bold uppercase">
                {selectedStat.source}
              </span>
              <span className="text-xs text-slate-400 font-mono">ID: {selectedStat.id}</span>
            </div>

            <div className="text-4xl font-extrabold text-cyan-400 font-[#Space_Grotesk] mb-2">
              {selectedStat.stat} {selectedStat.title}
            </div>

            <p className="text-slate-300 text-sm mb-6 leading-relaxed">
              {selectedStat.details.keyFact}
            </p>

            {/* Affected Provinces */}
            <div className="mb-6 p-4 rounded-xl bg-slate-900 border border-white/10">
              <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">
                Most Severely Impacted Regions
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedStat.details.affectedProvinces.map((prov) => (
                  <span
                    key={prov}
                    className="px-2.5 py-1 rounded-md bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-semibold"
                  >
                    {prov}
                  </span>
                ))}
              </div>
            </div>

            {/* Primary Causes */}
            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider mb-2">
                Primary Contamination Vectors
              </h4>
              <ul className="space-y-2 text-sm text-slate-200">
                {selectedStat.details.primaryCauses.map((cause) => (
                  <li key={cause} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{cause}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer Reference */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <span>Verified Report Reference</span>
              <a
                href={selectedStat.details.referenceLink}
                target="_blank"
                rel="noreferrer"
                className="text-cyan-400 hover:underline flex items-center gap-1 font-semibold"
              >
                Official Source <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
