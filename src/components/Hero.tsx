import React from 'react';
import { ArrowDown, PlusCircle } from 'lucide-react';

interface HeroProps {
  onBrowseClick: () => void;
  onSellClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBrowseClick, onSellClick }) => {
  return (
    <section className="relative pt-12 pb-16 sm:pt-16 sm:pb-20 border-b-3 border-white overflow-hidden bg-[#141416]/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        
        {/* Monospace Meta Tag */}
        <div className="meta text-white/60 mb-4 flex items-center space-x-2">
          <span className="w-2.5 h-2.5 bg-[#E63946] inline-block animate-pulse" />
          <span>System v.1 // Peer-to-Peer Protocol &bull; VinnovateIT</span>
        </div>

        {/* Gaegu Cursive Massive Display Heading */}
        <h1 className="font-gaegu text-[4.5rem] sm:text-[7rem] md:text-[8.5rem] font-bold leading-[0.85] text-white mb-8">
          Sell it.<br />
          Find it.<br />
          <span className="text-[#E63946] block">Campus only.</span>
        </h1>

        {/* Description Text */}
        <p className="text-base sm:text-lg text-white/80 font-sans leading-relaxed max-w-xl mb-10">
          The verified student marketplace to buy and sell textbooks, bicycles, calculators, and hostel gear directly on campus with zero commission.
        </p>

        {/* Action Buttons & Protocol Badge */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-12">
          <button
            id="hero-browse-cta"
            onClick={onBrowseClick}
            className="btn-primary py-4 px-8 text-sm font-bold tracking-wider"
          >
            <span>Browse Listings</span>
            <ArrowDown className="w-4 h-4 text-white" />
          </button>

          <button
            onClick={onSellClick}
            className="btn-secondary py-3.5 px-6 text-xs font-bold tracking-wider"
          >
            <PlusCircle className="w-4 h-4 text-[#141416]" />
            <span>Post a Listing</span>
          </button>

          <div className="meta border-l-2 border-white/60 pl-4 text-white/70 space-y-0.5">
            <div>[01] STUDENT VERIFIED</div>
            <div>[02] 0% COMMISSION</div>
            <div>[03] INSTANT EXCHANGE</div>
          </div>
        </div>

      </div>
    </section>
  );
};


