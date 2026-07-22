import React, { useState, useEffect } from 'react';
import { Listing } from '../types';
import { ListingCard } from './ListingCard';
import { LiveCounter } from './LiveCounter';
import { Search, PackageOpen, Heart } from 'lucide-react';

interface ListingsGridProps {
  listings: Listing[];
  onMessageSeller: (listing: Listing) => void;
}

export const ListingsGrid: React.FC<ListingsGridProps> = ({
  listings,
  onMessageSeller,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'newest' | 'price-low' | 'price-high'>('newest');
  const [mainTab, setMainTab] = useState<'all' | 'favourites'>('all');

  // Favourites state with localStorage persistence
  const [favourites, setFavourites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('campus_market_favourites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('campus_market_favourites', JSON.stringify(favourites));
    } catch (e) {
      console.error('Failed to save favourites to localStorage:', e);
    }
  }, [favourites]);

  const toggleFavourite = (id: string) => {
    setFavourites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Filter listings
  const filteredListings = listings.filter((item) => {
    // Main tab filter
    if (mainTab === 'favourites' && !favourites.includes(item.id)) {
      return false;
    }
    // Category filter
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;
    // Search filter live by item name
    const matchesSearch =
      !searchQuery.trim() ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase().trim());

    return matchesCategory && matchesSearch;
  });

  // Sort listings
  const sortedListings = [...filteredListings].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    return 0; // Default order keeps newly added on top
  });

  const categories = ['All', 'Books', 'Cycles', 'Electronics', 'Other'];

  return (
    <section id="listings-section" className="py-12 sm:py-16 border-t-3 border-white bg-[#141416]/90">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        
        {/* Section Header & Live Counter Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b-2 border-white/20 pb-6">
          <div>
            <div className="meta text-white/60 mb-1">
              Recent Arrivals // Campus Marketplace
            </div>
            <h2 className="font-gaegu text-5xl sm:text-7xl font-bold text-white leading-tight">
              Live Listings
            </h2>
            <p className="text-sm text-white/80 font-sans mt-1">
              Pre-owned books, cycles, and electronics posted directly by verified students.
            </p>
          </div>

          {/* Live Counter */}
          <div>
            <LiveCounter targetCount={listings.length} />
          </div>
        </div>

        {/* Tab Switcher: All listings vs My favourites */}
        <div className="flex items-center space-x-3 mb-6">
          <button
            onClick={() => setMainTab('all')}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all border-2 cursor-pointer flex items-center space-x-2 ${
              mainTab === 'all'
                ? 'bg-[#E63946] text-white border-white shadow-[3px_3px_0_#FFFFFF]'
                : 'bg-[#1E1E22] text-white border-white/60 hover:border-white'
            }`}
          >
            <span>All Listings</span>
            <span className="font-mono font-bold text-xs text-[#141416] bg-white px-1.5 py-0.5">
              [{listings.length}]
            </span>
          </button>

          <button
            onClick={() => setMainTab('favourites')}
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all border-2 cursor-pointer flex items-center space-x-2 ${
              mainTab === 'favourites'
                ? 'bg-[#E63946] text-white border-white shadow-[3px_3px_0_#FFFFFF]'
                : 'bg-[#1E1E22] text-white border-white/60 hover:border-white'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${mainTab === 'favourites' ? 'text-white fill-white' : 'text-[#E63946]'}`} />
            <span>Favourites</span>
            <span className="font-mono font-bold text-xs text-[#141416] bg-white px-1.5 py-0.5">
              [{favourites.length}]
            </span>
          </button>
        </div>

        {/* Search & Category Filter Controls Container */}
        <div className="bg-[#1E1E22] p-5 border-3 border-white mb-8 space-y-4 shadow-[5px_5px_0_#FFFFFF]">
          
          {/* Search bar */}
          <div className="relative w-full">
            <Search className="w-4 h-4 text-white/50 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for books, cycles, electronics…"
              className="w-full pl-11 pr-10 py-3 text-xs sm:text-sm border-2 border-white bg-[#141416] text-white font-sans placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#E63946]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono text-white/70 hover:text-white cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>

          {/* Category filter chips */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <div className="flex items-center space-x-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider transition-all shrink-0 cursor-pointer border-2 ${
                      isActive
                        ? 'bg-[#E63946] text-white border-white font-bold'
                        : 'bg-[#141416] text-white/80 border-white/40 hover:border-white hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Sort Selector */}
            <div className="flex items-center space-x-2 shrink-0">
              <span className="meta text-white/70">Sort:</span>
              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="px-3 py-1.5 text-xs font-mono uppercase border-2 border-white bg-[#141416] text-white focus:outline-none focus:ring-2 focus:ring-[#E63946] cursor-pointer"
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

        </div>

        {/* Listings Grid Cards */}
        {sortedListings.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {sortedListings.map((listing, idx) => (
              <ListingCard
                key={listing.id}
                listing={listing}
                index={idx}
                isFavorited={favourites.includes(listing.id)}
                onToggleFavourite={toggleFavourite}
                onMessageClick={onMessageSeller}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-[#1E1E22] border-3 border-white p-8">
            <PackageOpen className="w-10 h-10 text-[#E63946] mx-auto mb-3" />
            <h3 className="font-gaegu text-3xl font-bold text-white mb-1">
              {mainTab === 'favourites' ? 'No favourite items saved' : 'No listings found'}
            </h3>
            <p className="text-xs text-white/70 font-sans max-w-sm mx-auto mb-6">
              {mainTab === 'favourites'
                ? 'Click the heart icon on any campus listing to save it to your favourites.'
                : 'No items matching your search or category filter.'}
            </p>
            <button
              onClick={() => {
                setMainTab('all');
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="btn-primary py-2.5 px-5 text-xs"
            >
              Reset Filters & Show All
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

