import React, { useState } from 'react';
import { HeaderBanner } from './components/HeaderBanner';
import { HeroSection } from './components/HeroSection';
import { CrisisStatsGrid } from './components/CrisisStatsGrid';
import { StorySection } from './components/StorySection';
import { WaterMapSection } from './components/WaterMapSection';
import { SolutionBlueprint } from './components/SolutionBlueprint';
import { ImpactCalculator } from './components/ImpactCalculator';
import { CommitmentSection } from './components/CommitmentSection';
import { AiWaterAssistantModal } from './components/AiWaterAssistantModal';
import { Footer } from './components/Footer';

export default function App() {
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [selectedPledge, setSelectedPledge] = useState<{ amount: number; frequency: 'monthly' | 'one-time' }>({
    amount: 25,
    frequency: 'monthly',
  });

  const handleSelectPledge = (amount: number, frequency: 'monthly' | 'one-time') => {
    setSelectedPledge({ amount, frequency });
  };

  return (
    <div className="min-h-screen bg-[#050B14] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black">
      {/* Sticky Header Banner */}
      <HeaderBanner onOpenAiAssistant={() => setIsAiModalOpen(true)} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <HeroSection />

        {/* Section 1: The Crisis in Data */}
        <section id="crisis">
          <CrisisStatsGrid />
        </section>

        {/* Section 2: Storytelling - Parveen's Story */}
        <StorySection />

        {/* Section 3: Interactive Solar Filtration Hubs Map */}
        <WaterMapSection />

        {/* Section 4: Solution Blueprint */}
        <SolutionBlueprint />

        {/* Section 5: Impact Calculator */}
        <ImpactCalculator onSelectPledge={handleSelectPledge} />

        {/* Section 6: Action Commitment Form */}
        <CommitmentSection
          initialAmount={selectedPledge.amount}
          initialFrequency={selectedPledge.frequency}
        />
      </main>

      {/* AI Assistant Modal */}
      <AiWaterAssistantModal isOpen={isAiModalOpen} onClose={() => setIsAiModalOpen(false)} />

      {/* Footer */}
      <Footer />
    </div>
  );
}
