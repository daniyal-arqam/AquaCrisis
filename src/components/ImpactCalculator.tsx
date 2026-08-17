import React, { useState } from 'react';
import { Calculator, Droplet, Shield, Heart, DollarSign, ArrowRight, Sparkles, Clock, Check } from 'lucide-react';

interface ImpactCalculatorProps {
  onSelectPledge: (amount: number, frequency: 'monthly' | 'one-time') => void;
}

export const ImpactCalculator: React.FC<ImpactCalculatorProps> = ({ onSelectPledge }) => {
  const [frequency, setFrequency] = useState<'monthly' | 'one-time'>('monthly');
  const [amount, setAmount] = useState<number>(25);

  const presetAmounts = [10, 25, 50, 100, 250];

  // Dynamic calculations based on $1 = 40 Liters per month
  const annualAmount = frequency === 'monthly' ? amount * 12 : amount;
  const litersPerYear = annualAmount * 480; // 480 Liters per dollar
  const childrenProtected = Math.max(1, Math.floor(annualAmount / 5)); // $5 per child per year
  const medicalSavingsPkr = Math.floor(annualAmount * 280 * 2.5); // PKR conversion + medical savings factor
  const walkHoursSaved = Math.floor(annualAmount * 14); // Hours saved

  const handlePledgeClick = () => {
    onSelectPledge(amount, frequency);
    const formElement = document.getElementById('commit');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="calculator" className="py-20 bg-[#080f1a] relative border-b border-cyan-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-3">
            <Calculator className="w-3.5 h-3.5" />
            <span>Transparent Impact Estimator</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-[#Space_Grotesk]">
            See the Power of Your Support
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            Every dollar contributed directly translates into solar RO filtration equipment, local technician stipends, and clean water delivery.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-slate-900 border border-cyan-500/30 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* Toggle Frequency */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex p-1 rounded-xl bg-[#050b14] border border-cyan-500/30">
              <button
                onClick={() => setFrequency('monthly')}
                className={`px-6 py-2.5 rounded-lg text-xs font-bold tracking-wider uppercase transition-all ${
                  frequency === 'monthly'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Monthly Sponsor
              </button>
              <button
                onClick={() => setFrequency('one-time')}
                className={`px-6 py-2.5 rounded-lg text-xs font-bold tracking-wider uppercase transition-all ${
                  frequency === 'one-time'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black shadow-lg'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                One-Time Gift
              </button>
            </div>
          </div>

          {/* Preset Buttons */}
          <div className="mb-8">
            <label className="block text-center text-xs font-bold uppercase text-slate-400 tracking-wider mb-4">
              Select or Custom Pledge Amount (USD)
            </label>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {presetAmounts.map((preset) => (
                <button
                  key={preset}
                  onClick={() => setAmount(preset)}
                  className={`px-5 py-3 rounded-xl font-mono text-base font-extrabold transition-all ${
                    amount === preset
                      ? 'bg-cyan-400 text-black ring-2 ring-cyan-300 shadow-lg shadow-cyan-400/30 scale-105'
                      : 'bg-[#050b14] text-white border border-white/10 hover:border-cyan-500/50'
                  }`}
                >
                  ${preset}
                  {frequency === 'monthly' && <span className="text-[10px] opacity-80 font-normal">/mo</span>}
                </button>
              ))}
            </div>

            {/* Custom Input */}
            <div className="mt-4 flex items-center justify-center gap-2 max-w-xs mx-auto">
              <div className="relative w-full">
                <DollarSign className="w-4 h-4 text-cyan-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="number"
                  min="1"
                  max="5000"
                  value={amount}
                  onChange={(e) => setAmount(Math.max(1, Number(e.target.value)))}
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#050b14] border border-cyan-500/30 text-white font-mono text-center font-bold text-sm focus:outline-none focus:border-cyan-400"
                  placeholder="Custom Amount"
                />
              </div>
            </div>
          </div>

          {/* Dynamic Impact Output Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="p-4 rounded-2xl bg-[#050b14] border border-cyan-500/20 text-center">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mx-auto mb-2">
                <Droplet className="w-5 h-5 fill-cyan-400/20" />
              </div>
              <p className="text-2xl font-black text-cyan-300 font-mono">
                {litersPerYear.toLocaleString()} L
              </p>
              <p className="text-[11px] text-slate-400 font-medium uppercase mt-1">
                Purified Water / Year
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#050b14] border border-cyan-500/20 text-center">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mx-auto mb-2">
                <Shield className="w-5 h-5" />
              </div>
              <p className="text-2xl font-black text-white font-mono">
                {childrenProtected} Children
              </p>
              <p className="text-[11px] text-slate-400 font-medium uppercase mt-1">
                Protected from Typhoid
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#050b14] border border-cyan-500/20 text-center">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mx-auto mb-2">
                <Heart className="w-5 h-5 text-rose-400 fill-rose-400/20" />
              </div>
              <p className="text-2xl font-black text-emerald-400 font-mono">
                Rs. {medicalSavingsPkr.toLocaleString()}
              </p>
              <p className="text-[11px] text-slate-400 font-medium uppercase mt-1">
                Medical Costs Saved
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#050b14] border border-cyan-500/20 text-center">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mx-auto mb-2">
                <Clock className="w-5 h-5" />
              </div>
              <p className="text-2xl font-black text-cyan-300 font-mono">
                {walkHoursSaved} Hours
              </p>
              <p className="text-[11px] text-slate-400 font-medium uppercase mt-1">
                Schoolgirl Walk Saved
              </p>
            </div>
          </div>

          {/* Action Trigger */}
          <div className="text-center pt-2">
            <button
              onClick={handlePledgeClick}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black font-extrabold text-sm uppercase tracking-wider shadow-xl shadow-cyan-400/30 hover:scale-105 transition-all inline-flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Confirm ${amount}{frequency === 'monthly' ? '/mo' : ''} Commitment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
