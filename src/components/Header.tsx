import React from 'react';
import { ShoppingCart, PlusCircle, Heart } from 'lucide-react';

interface HeaderProps {
  onScrollToForm: () => void;
  onScrollToListings: () => void;
  totalListingsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onScrollToForm,
  onScrollToListings,
  totalListingsCount,
}) => {
  return (
    <header className="bg-[#1E1E22] border-b-3 lg:border-b-0 lg:border-r-3 border-white p-5 sm:p-8 flex flex-col justify-between lg:w-72 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen z-40">
      {/* Top Brand & Subtitle */}
      <div className="space-y-4">
        <div 
          onClick={onScrollToListings}
          className="cursor-pointer group inline-block"
        >
          {/* Logo in Gaegu font */}
          <div className="font-gaegu text-5xl sm:text-6xl text-[#E63946] font-bold leading-[0.85] tracking-tight -rotate-3 transition-transform group-hover:rotate-0">
            Campus<br />Market.
          </div>
        </div>

        <div className="meta text-white/60">
          [ PROTOCOL V.1 ]
        </div>
      </div>

      {/* Navigation CTA Buttons */}
      <nav className="my-6 lg:my-auto flex flex-row lg:flex-col flex-wrap gap-3">
        <button
          onClick={onScrollToForm}
          className="btn-primary w-full sm:w-auto lg:w-full py-3.5 px-4 text-xs font-bold uppercase tracking-wider"
        >
          <PlusCircle className="w-4 h-4 text-white shrink-0" />
          <span>Post Listing</span>
        </button>

        <button
          onClick={onScrollToListings}
          className="btn-secondary w-full sm:w-auto lg:w-full py-3 px-4 text-xs font-bold uppercase tracking-wider"
        >
          <ShoppingCart className="w-4 h-4 shrink-0 text-[#141416]" />
          <span>Listings [{String(totalListingsCount).padStart(2, '0')}]</span>
        </button>

        <button
          onClick={onScrollToListings}
          className="btn-secondary w-full sm:w-auto lg:w-full py-3 px-4 text-xs font-bold uppercase tracking-wider"
        >
          <Heart className="w-4 h-4 shrink-0 text-[#E63946] fill-[#E63946]" />
          <span>Favourites</span>
        </button>
      </nav>

      {/* Footer Meta info in sidebar */}
      <div className="meta text-white/50 pt-2 border-t border-white/20 hidden lg:block">
        VinnovateIT // <br />Peer-to-Peer Protocol
      </div>
    </header>
  );
};


