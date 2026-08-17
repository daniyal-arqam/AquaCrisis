import React, { useState } from 'react';
import { STORY_CHAPTERS } from '../data/mockData';
import { Clock, MapPin, Volume2, VolumeX, Heart, BookOpen, Sparkles, ChevronRight } from 'lucide-react';

export const StorySection: React.FC = () => {
  const [activeChapterId, setActiveChapterId] = useState<string>(STORY_CHAPTERS[0].id);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const activeChapter = STORY_CHAPTERS.find((c) => c.id === activeChapterId) || STORY_CHAPTERS[0];

  const handleToggleAudio = () => {
    if ('speechSynthesis' in window) {
      if (isPlayingAudio) {
        window.speechSynthesis.cancel();
        setIsPlayingAudio(false);
      } else {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(activeChapter.quote || activeChapter.content);
        utterance.rate = 0.95;
        utterance.onend = () => setIsPlayingAudio(false);
        utterance.onerror = () => setIsPlayingAudio(false);
        window.speechSynthesis.speak(utterance);
        setIsPlayingAudio(true);
      }
    } else {
      alert('Text-to-speech is not supported in this browser.');
    }
  };

  return (
    <section id="story" className="py-20 bg-[#050b14] relative border-b border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-3">
            <Heart className="w-3.5 h-3.5 text-rose-400" />
            <span>Human Impact • Personal Journey</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-[#Space_Grotesk]">
            A Walk in Her Shoes
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            Behind the national statistics are real human lives. Walk through a day in the life of Parveen from rural Sindh.
          </p>
        </div>

        {/* Story Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Sticky Portrait Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-3xl bg-slate-900 border border-cyan-500/30 overflow-hidden shadow-2xl relative group">
              {/* Image Container */}
              <div className="relative h-96 sm:h-[450px] overflow-hidden">
                <img
                  src={activeChapter.image}
                  alt="Parveen - Rural Sindh"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080f1a] via-[#080f1a]/40 to-transparent" />

                {/* Chapter Number Badge */}
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-xl bg-cyan-950/90 border border-cyan-400/40 text-cyan-300 text-xs font-bold font-mono">
                  CHAPTER {activeChapter.number} OF 03
                </div>

                {/* Audio Quote Toggle Button */}
                <button
                  onClick={handleToggleAudio}
                  className={`absolute top-4 right-4 p-3 rounded-full border shadow-xl backdrop-blur-md transition-all flex items-center gap-2 text-xs font-bold ${
                    isPlayingAudio
                      ? 'bg-cyan-500 text-black border-cyan-400 animate-pulse'
                      : 'bg-black/60 text-cyan-300 border-cyan-500/40 hover:bg-black/80 hover:text-white'
                  }`}
                  title="Listen to story audio quote"
                >
                  {isPlayingAudio ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  <span>{isPlayingAudio ? 'Pause Narration' : 'Listen Quote'}</span>
                </button>
              </div>

              {/* Quote Card Overlay */}
              <div className="p-6 sm:p-8 relative bg-[#080f1a]">
                <blockquote className="text-slate-200 text-base sm:text-lg italic leading-relaxed mb-4 border-l-2 border-cyan-400 pl-4">
                  &ldquo;{activeChapter.quote}&rdquo;
                </blockquote>
                <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-white/10">
                  <span className="font-semibold text-cyan-300">Parveen • Tharparkar, Sindh</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" /> Rural Sindh
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Scrollable Story Chapters */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {STORY_CHAPTERS.map((chap) => {
              const isActive = chap.id === activeChapterId;

              return (
                <div
                  key={chap.id}
                  onClick={() => setActiveChapterId(chap.id)}
                  className={`cursor-pointer rounded-2xl p-6 sm:p-8 transition-all duration-300 border ${
                    isActive
                      ? 'bg-slate-900 border-cyan-400/80 shadow-xl shadow-cyan-950/50 ring-1 ring-cyan-400/30'
                      : 'bg-slate-900/40 border-white/10 hover:border-cyan-500/40 hover:bg-slate-900/70'
                  }`}
                >
                  {/* Header Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-8 h-8 rounded-full font-mono text-xs font-bold flex items-center justify-center ${
                          isActive
                            ? 'bg-cyan-500 text-black'
                            : 'bg-white/10 text-slate-400'
                        }`}
                      >
                        {chap.number}
                      </span>
                      <h3 className="text-xl font-extrabold text-white font-[#Space_Grotesk]">
                        {chap.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-3 text-xs text-slate-400">
                      <span className="flex items-center gap-1 font-mono text-cyan-300">
                        <Clock className="w-3.5 h-3.5" /> {chap.time}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 font-mono">
                        {chap.distance}
                      </span>
                    </div>
                  </div>

                  {/* Chapter Content */}
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                    {chap.content}
                  </p>

                  {/* Chapter Key Stats Chips */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10">
                    {chap.stats.map((st) => (
                      <div key={st.label} className="p-2.5 rounded-lg bg-[#050b14] border border-white/5">
                        <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">
                          {st.label}
                        </p>
                        <p className="text-sm font-bold text-cyan-300 font-mono mt-0.5">
                          {st.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Read More Trigger */}
                  {!isActive && (
                    <div className="mt-4 text-xs font-bold text-cyan-400 flex items-center gap-1">
                      <span>Select Chapter</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Story CTA Box */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-cyan-950/80 via-slate-900 to-cyan-950/80 border border-cyan-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-cyan-400 shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-white">Help Write Chapter 4 for Women Like Parveen</h4>
                  <p className="text-xs text-slate-300">A $25 pledge powers clean water access for an entire family for 1 year.</p>
                </div>
              </div>
              <a
                href="#calculator"
                className="px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-xs tracking-wider shrink-0 shadow-md transition-all"
              >
                Calculate Your Impact
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
