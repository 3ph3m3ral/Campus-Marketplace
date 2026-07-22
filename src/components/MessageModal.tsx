import React, { useState } from 'react';
import { Listing } from '../types';
import { X, Send, Copy, Check, MapPin, ExternalLink } from 'lucide-react';

interface MessageModalProps {
  listing: Listing | null;
  onClose: () => void;
}

export const MessageModal: React.FC<MessageModalProps> = ({ listing, onClose }) => {
  if (!listing) return null;

  const [messageText, setMessageText] = useState(
    `Hi ${listing.sellerName}! Is "${listing.name}" still available for ₹${listing.price}?`
  );
  const [copied, setCopied] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const presetMessages = [
    `Is this still available?`,
    `Can we meet at the Central Library / Canteen today?`,
    `Would you consider ₹${Math.max(50, listing.price - 50)} for a quick deal?`,
    `Is the condition still as described in your post?`
  ];

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(listing.sellerContact);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleSendInApp = (e: React.FormEvent) => {
    e.preventDefault();
    setSentSuccess(true);
    setTimeout(() => {
      setSentSuccess(false);
      onClose();
    }, 2000);
  };

  const cleanPhone = listing.sellerContact.replace(/[^0-9]/g, '');
  const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(messageText)}`;

  return (
    <div className="fixed inset-0 z-50 bg-[#141416]/80 backdrop-blur-xs flex items-center justify-center p-4 font-sans">
      <div className="bg-[#1E1E22] max-w-lg w-full border-3 border-white shadow-[8px_8px_0_#FFFFFF] overflow-hidden relative text-white">
        
        {/* Modal Header */}
        <div className="bg-[#141416] text-white p-5 border-b-3 border-white flex items-center justify-between">
          <div>
            <h3 className="font-gaegu text-3xl font-bold text-white tracking-wide">CONNECT WITH SELLER</h3>
            <p className="meta text-[#E63946]">Direct campus student connection</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer border border-white/20"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Item Summary Bar */}
        <div className="bg-[#141416] p-4 border-b-2 border-white flex items-center space-x-3">
          <img
            src={listing.imageUrl}
            alt={listing.name}
            className="w-12 h-12 object-cover border-2 border-white"
          />
          <div className="flex-1 min-w-0">
            <h4 className="font-sans font-bold text-white text-sm truncate">{listing.name}</h4>
            <div className="flex items-center space-x-2 meta text-white/80 mt-0.5">
              <span className="font-mono font-bold text-base text-[#E63946]">₹{listing.price}</span>
              <span>&bull;</span>
              <span className="flex items-center">
                <MapPin className="w-3 h-3 mr-0.5 text-[#E63946]" />
                {listing.sellerLocation}
              </span>
            </div>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-5">
          {/* Seller Profile Info */}
          <div className="p-3.5 bg-[#141416] border-2 border-white flex items-center justify-between">
            <div>
              <p className="meta text-white/60">Seller Details</p>
              <p className="text-sm font-bold text-white">{listing.sellerName}</p>
              <p className="text-xs font-mono text-white/80">{listing.sellerContact}</p>
            </div>

            <button
              onClick={handleCopyPhone}
              className="btn-secondary px-3 py-1.5 text-xs"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          {/* Preset Messages */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-white mb-2 font-bold">Quick Presets:</label>
            <div className="flex flex-wrap gap-1.5">
              {presetMessages.map((msg, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setMessageText(`Hi ${listing.sellerName}! ${msg}`)}
                  className="px-2.5 py-1 bg-[#141416] hover:bg-white hover:text-[#141416] border border-white/60 text-[11px] font-mono text-white transition-colors cursor-pointer text-left"
                >
                  "{msg}"
                </button>
              ))}
            </div>
          </div>

          {/* Message Form */}
          <form onSubmit={handleSendInApp} className="space-y-4">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-white mb-1 font-bold">Your Message:</label>
              <textarea
                rows={3}
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm border-2 border-white bg-[#141416] text-white font-sans focus:outline-none focus:ring-2 focus:ring-[#E63946]"
              />
            </div>

            {sentSuccess ? (
              <div className="p-3 bg-emerald-950 border-2 border-emerald-500 text-center text-xs font-mono uppercase tracking-wider text-emerald-200">
                ✓ Note sent to {listing.sellerName}!
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary py-2.5 px-4 text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 text-center"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>

                <button
                  type="submit"
                  className="btn-primary py-2.5 px-4 text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Direct</span>
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

