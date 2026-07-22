import React, { useState } from 'react';
import { Listing } from './types';
import { INITIAL_LISTINGS } from './data/initialListings';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SellForm } from './components/SellForm';
import { ListingsGrid } from './components/ListingsGrid';
import { MessageModal } from './components/MessageModal';
import { Footer } from './components/Footer';

export default function App() {
  const [listings, setListings] = useState<Listing[]>(INITIAL_LISTINGS);
  const [activeMessageListing, setActiveMessageListing] = useState<Listing | null>(null);

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Handle adding a new listing from the Sell Form
  const handleAddListing = (newListing: Listing) => {
    // Add to top of grid
    setListings((prev) => [newListing, ...prev]);

    // Smooth scroll to the listings grid section where the new card rises in
    setTimeout(() => {
      scrollToSection('listings-section');
    }, 100);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#141416] text-white font-sans radial-bg selection:bg-[#E63946] selection:text-white">
      {/* Playful Dark Header / Sidebar Navigation */}
      <Header
        onScrollToForm={() => scrollToSection('sell-form-section')}
        onScrollToListings={() => scrollToSection('listings-section')}
        totalListingsCount={listings.length}
      />

      {/* Main Scrollable Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        <main className="flex-1">
          {/* (1) Hero Section */}
          <Hero
            onBrowseClick={() => scrollToSection('listings-section')}
            onSellClick={() => scrollToSection('sell-form-section')}
          />

          {/* (2) "Sell an item" Form Section */}
          <SellForm onAddListing={handleAddListing} />

          {/* (3) Listings Grid & Counter Section */}
          <ListingsGrid
            listings={listings}
            onMessageSeller={(listing) => setActiveMessageListing(listing)}
          />
        </main>

        {/* (4) Required Footer */}
        <Footer />
      </div>

      {/* Message Seller Modal */}
      <MessageModal
        listing={activeMessageListing}
        onClose={() => setActiveMessageListing(null)}
      />
    </div>
  );
}
