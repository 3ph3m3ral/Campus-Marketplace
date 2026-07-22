import React from 'react';
import { motion } from 'motion/react';
import { Listing } from '../types';
import { MessageSquare, MapPin, Clock, Heart } from 'lucide-react';

interface ListingCardProps {
  listing: Listing;
  index?: number;
  isFavorited: boolean;
  onToggleFavourite: (id: string) => void;
  onMessageClick: (listing: Listing) => void;
}

export const ListingCard: React.FC<ListingCardProps> = ({
  listing,
  index = 0,
  isFavorited,
  onToggleFavourite,
  onMessageClick,
}) => {
  const listingNum = String(index + 1).padStart(2, '0');
  const rotationDegrees = [-1.5, 1, -2, 1.5][index % 4];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.04 }}
      style={{ transform: `rotate(${rotationDegrees}deg)` }}
      className={`listing-card-playful p-5 sm:p-6 flex flex-col justify-between ${
        listing.isNew ? 'ring-3 ring-[#E63946]' : ''
      }`}
    >
      <div>
        {/* Meta Header */}
        <div className="flex items-center justify-between meta text-white/60 mb-3">
          <span>Listing {listingNum} // {listing.category}</span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavourite(listing.id);
            }}
            aria-label={isFavorited ? "Remove from favourites" : "Add to favourites"}
            className="p-1 text-white hover:text-[#E63946] transition-colors cursor-pointer"
          >
            <Heart
              className={`w-4 h-4 ${
                isFavorited ? 'text-[#E63946] fill-[#E63946]' : ''
              }`}
            />
          </button>
        </div>

        {/* Photo Container */}
        <div className="relative aspect-4/3 w-full bg-[#141416] overflow-hidden border-3 border-white mb-4">
          <img
            src={listing.imageUrl}
            alt={listing.name}
            className="w-full h-full object-cover transition-all duration-300 hover:scale-105"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80';
            }}
          />
          {listing.isNew && (
            <span className="absolute top-2 left-2 bg-[#E63946] text-white font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border border-white">
              NEW
            </span>
          )}
          <span className="absolute bottom-2 right-2 bg-white border border-[#141416] text-[#141416] font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
            {listing.condition}
          </span>
        </div>

        {/* Item Name */}
        <h3 className="font-sans text-lg font-bold text-white leading-snug line-clamp-2 mb-2">
          {listing.name}
        </h3>

        {/* Description */}
        <p className="meta text-white/70 line-clamp-2 mb-3 leading-relaxed normal-case font-normal">
          {listing.description}
        </p>

        {/* Price Tag in Space Mono */}
        <div className="font-mono text-3xl sm:text-4xl font-bold text-[#E63946] my-2">
          ₹{listing.price.toLocaleString('en-IN')}
        </div>

        {/* Location & Time */}
        <div className="flex items-center justify-between meta text-white/50 mb-5">
          <span className="flex items-center">
            <MapPin className="w-3 h-3 mr-1 text-[#E63946]" />
            {listing.sellerLocation}
          </span>
          <span className="flex items-center">
            <Clock className="w-3 h-3 mr-1 opacity-50" />
            {listing.postedAt}
          </span>
        </div>
      </div>

      {/* Connect / Message Button */}
      <button
        onClick={() => onMessageClick(listing)}
        className="btn-primary w-full py-3 text-xs font-bold uppercase tracking-wider mt-2"
      >
        <MessageSquare className="w-4 h-4 text-white" />
        <span>Connect</span>
      </button>
    </motion.div>
  );
};

