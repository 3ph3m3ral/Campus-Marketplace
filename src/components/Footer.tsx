import React from 'react';
import { Heart, Code } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#141416] text-white border-t-3 border-white py-10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 border-b-2 border-white/20">
          
          {/* Brand Logo & Name */}
          <div className="flex items-center space-x-3 text-center sm:text-left">
            <div className="w-10 h-10 bg-[#E63946] text-white flex items-center justify-center font-gaegu text-xl font-bold border-2 border-white shadow-[2px_2px_0_#FFFFFF]">
              CM
            </div>
            <div>
              <p className="font-gaegu text-3xl uppercase tracking-tight font-bold text-white">
                Campus Marketplace
              </p>
              <p className="meta text-white/60">
                System v.1 // Peer-to-peer student protocol
              </p>
            </div>
          </div>

          {/* Quick links */}
          <div className="flex items-center space-x-6 meta text-white/80">
            <a href="#hero-browse-cta" className="hover:text-[#E63946] transition-colors">
              Hero
            </a>
            <a href="#sell-form-section" className="hover:text-[#E63946] transition-colors">
              Sell Item
            </a>
            <a href="#listings-section" className="hover:text-[#E63946] transition-colors">
              Listings Grid
            </a>
          </div>
        </div>

        {/* Required Mandatory Footer Text */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between meta text-white/80 gap-3">
          <div className="flex items-center space-x-2">
            <Code className="w-3.5 h-3.5 text-[#E63946]" />
            <span className="text-xs text-white bg-white/10 px-2.5 py-1 border border-white/30">
              Built live at the VinnovateIT Vibe Coding Workshop
            </span>
          </div>

          <div className="flex items-center space-x-1.5 text-xs text-white/70 font-mono">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-[#E63946] fill-[#E63946] inline" />
            <span>for campus students</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

