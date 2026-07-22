import React, { useState } from 'react';
import { Category, Condition, Listing } from '../types';
import { CATEGORY_PLACEHOLDERS } from '../data/initialListings';
import { Sparkles, Image as ImageIcon, Upload, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface SellFormProps {
  onAddListing: (listing: Listing) => void;
}

export const SellForm: React.FC<SellFormProps> = ({ onAddListing }) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Category>('Books');
  const [price, setPrice] = useState('');
  const [condition, setCondition] = useState<Condition>('Good');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [customImageMode, setCustomImageMode] = useState<'preset' | 'url' | 'upload'>('preset');

  const [sellerName, setSellerName] = useState('');
  const [sellerLocation, setSellerLocation] = useState('');
  const [sellerContact, setSellerContact] = useState('');

  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiTips, setAiTips] = useState<string[]>([]);
  const [successMessage, setSuccessMessage] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const categoriesList: { label: Category; icon: string }[] = [
    { label: 'Books', icon: '📚' },
    { label: 'Cycles', icon: '🚲' },
    { label: 'Electronics', icon: '⚡' },
    { label: 'Other', icon: '🎒' },
  ];

  const conditionsList: Condition[] = ['Like New', 'Good', 'Fair'];

  // Handle image upload from computer/phone
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrorMsg('Please select an image smaller than 5MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // AI Assistant Call
  const handleAiEnhance = async () => {
    if (!name.trim()) {
      setErrorMsg('Please enter an Item Name first to use AI Assistant');
      return;
    }
    setErrorMsg('');
    setIsAiLoading(true);

    try {
      const response = await fetch('/api/ai-enhance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itemName: name,
          category,
          condition,
          currentDescription: description,
        }),
      });

      const data = await response.json();
      if (data.success) {
        if (data.enhancedDescription) {
          setDescription(data.enhancedDescription);
        }
        if (data.suggestedPrice && !price) {
          setPrice(data.suggestedPrice.toString());
        }
        if (data.tips && Array.isArray(data.tips)) {
          setAiTips(data.tips);
        }
      }
    } catch (err) {
      console.error('AI Enhance error:', err);
      // Fallback enhancement if offline
      setDescription(
        description
          ? `${description} (Verified campus item, clean and ready for instant pickup).`
          : `Well maintained ${name} in ${condition} condition. Great for campus students.`
      );
      if (!price) setPrice('450');
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim()) {
      setErrorMsg('Item name is required');
      return;
    }

    const priceNum = parseFloat(price);
    if (isNaN(priceNum) || priceNum <= 0) {
      setErrorMsg('Please enter a valid price in rupees (₹)');
      return;
    }

    if (!description.trim()) {
      setErrorMsg('Please enter a short description');
      return;
    }

    // Determine photo to use
    const finalImage = imageUrl.trim() || CATEGORY_PLACEHOLDERS[category] || CATEGORY_PLACEHOLDERS['Other'];

    const newListing: Listing = {
      id: `listing-${Date.now()}`,
      name: name.trim(),
      category,
      price: priceNum,
      condition,
      description: description.trim(),
      imageUrl: finalImage,
      sellerName: sellerName.trim() || 'Campus Student',
      sellerLocation: sellerLocation.trim() || 'Hostel Campus',
      sellerContact: sellerContact.trim() || '+91 98765 00000',
      postedAt: 'Just now',
      isNew: true,
    };

    onAddListing(newListing);

    // Reset form
    setName('');
    setPrice('');
    setDescription('');
    setImageUrl('');
    setSellerName('');
    setSellerLocation('');
    setSellerContact('');
    setAiTips([]);

    setSuccessMessage(true);
    setTimeout(() => setSuccessMessage(false), 4000);
  };

  return (
    <section id="sell-form-section" className="py-12 sm:py-20 bg-[#141416]/95 text-white border-t-3 border-b-3 border-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        
        {/* Playful Dark Form Card */}
        <div className="bg-[#1E1E22] border-3 border-white p-6 sm:p-10 relative shadow-[8px_8px_0_#FFFFFF]">
          
          {/* Top Header */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b-2 border-white/20">
            <div>
              <div className="meta text-[#E63946] font-bold uppercase mb-1">
                Post a Listing // System v.1
              </div>
              <h2 className="font-gaegu text-4xl sm:text-5xl font-bold uppercase tracking-tight text-white">
                POST A LISTING
              </h2>
              <p className="text-xs sm:text-sm text-white/80 font-sans mt-1">
                List your used books, cycles, or electronics for fellow campus students.
              </p>
            </div>
            <div className="hidden sm:block meta text-white/50 border border-white/30 px-2 py-1">
              [Zero Commission]
            </div>
          </div>

          {/* Toast Banner */}
          {successMessage && (
            <div className="mb-6 p-4 bg-emerald-950 border-2 border-emerald-500 flex items-center space-x-3 text-emerald-200">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <p className="font-bold text-xs uppercase tracking-wider font-mono">Listing published successfully!</p>
                <p className="text-xs text-emerald-300 font-sans">Added to live campus marketplace grid.</p>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="mb-6 p-4 bg-[#E63946]/20 border-2 border-[#E63946] flex items-center space-x-3 text-[#E63946]">
              <AlertCircle className="w-4 h-4 text-[#E63946] shrink-0" />
              <p className="text-xs font-mono">{errorMsg}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* 1. Item Name */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-white font-bold mb-2">
                Item Name <span className="text-[#E63946]">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Casio FX-991EX Scientific Calculator or Hero Hybrid Cycle"
                className="w-full px-4 py-3 border-2 border-white bg-[#141416] text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#E63946] text-xs sm:text-sm font-sans"
                required
              />
            </div>

            {/* 2. Category: Monospace Pill Buttons */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-white font-bold mb-2">
                Category <span className="text-[#E63946]">*</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {categoriesList.map((cat) => {
                  const isSelected = category === cat.label;
                  return (
                    <button
                      key={cat.label}
                      type="button"
                      onClick={() => setCategory(cat.label)}
                      className={`px-4 py-2 text-xs font-mono uppercase tracking-wider transition-all cursor-pointer border-2 ${
                        isSelected
                          ? 'bg-[#E63946] text-white border-white font-bold shadow-[2px_2px_0_#FFFFFF]'
                          : 'bg-[#141416] text-white/80 border-white/40 hover:border-white'
                      }`}
                    >
                      <span className="mr-1.5">{cat.icon}</span>
                      <span>{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Price in Rupees */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-white font-bold mb-2">
                Price in Rupees (₹) <span className="text-[#E63946]">*</span>
              </label>
              <div className="relative max-w-xs">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-[#E63946] font-bold text-sm">
                  ₹
                </span>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="450"
                  className="w-full pl-8 pr-4 py-2.5 border-2 border-white bg-[#141416] text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#E63946] font-mono text-sm"
                  required
                />
              </div>
            </div>

            {/* 4. Condition */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-white font-bold mb-2">
                Condition <span className="text-[#E63946]">*</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {conditionsList.map((cond) => {
                  const isSelected = condition === cond;
                  return (
                    <button
                      key={cond}
                      type="button"
                      onClick={() => setCondition(cond)}
                      className={`px-4 py-2 text-xs font-mono uppercase tracking-wider transition-all cursor-pointer border-2 ${
                        isSelected
                          ? 'bg-[#E63946] text-white border-white font-bold shadow-[2px_2px_0_#FFFFFF]'
                          : 'bg-[#141416] text-white/80 border-white/40 hover:border-white'
                      }`}
                    >
                      {cond}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Short Description with AI Polish */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-mono uppercase tracking-wider text-white font-bold">
                  Short Description <span className="text-[#E63946]">*</span>
                </label>
                <button
                  type="button"
                  onClick={handleAiEnhance}
                  disabled={isAiLoading}
                  className="btn-secondary py-1 px-3 text-[11px]"
                >
                  {isAiLoading ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <Sparkles className="w-3 h-3 text-[#E63946]" />
                  )}
                  <span>AI Polish</span>
                </button>
              </div>

              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Mention semester edition, inclusions, and ideal campus meeting point..."
                className="w-full px-4 py-3 border-2 border-white bg-[#141416] text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#E63946] text-xs sm:text-sm font-sans"
                required
              />

              {aiTips.length > 0 && (
                <div className="mt-2.5 p-3 bg-[#141416] border-2 border-white text-xs text-white">
                  <p className="font-mono text-[10px] uppercase tracking-wider font-bold mb-1 text-[#E63946]">💡 Campus Selling Tips:</p>
                  <ul className="list-disc pl-4 space-y-0.5 font-sans">
                    {aiTips.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Photo Upload */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-white font-bold mb-2">
                Item Photo
              </label>

              <div className="flex items-center space-x-2 mb-3">
                <button
                  type="button"
                  onClick={() => setCustomImageMode('preset')}
                  className={`px-3 py-1 text-[11px] font-mono uppercase transition-all cursor-pointer border-2 ${
                    customImageMode === 'preset'
                      ? 'bg-white text-[#141416] border-white font-bold'
                      : 'bg-[#141416] text-white/70 border-white/40'
                  }`}
                >
                  Auto-Photo
                </button>
                <button
                  type="button"
                  onClick={() => setCustomImageMode('upload')}
                  className={`px-3 py-1 text-[11px] font-mono uppercase transition-all cursor-pointer border-2 ${
                    customImageMode === 'upload'
                      ? 'bg-white text-[#141416] border-white font-bold'
                      : 'bg-[#141416] text-white/70 border-white/40'
                  }`}
                >
                  Upload File
                </button>
                <button
                  type="button"
                  onClick={() => setCustomImageMode('url')}
                  className={`px-3 py-1 text-[11px] font-mono uppercase transition-all cursor-pointer border-2 ${
                    customImageMode === 'url'
                      ? 'bg-white text-[#141416] border-white font-bold'
                      : 'bg-[#141416] text-white/70 border-white/40'
                  }`}
                >
                  Image URL
                </button>
              </div>

              {customImageMode === 'preset' && (
                <div className="p-3 bg-[#141416] border-2 border-dashed border-white/40 flex items-center space-x-2 text-xs text-white/80 font-sans">
                  <ImageIcon className="w-4 h-4 text-[#E63946]" />
                  <span>A clean high-res photo for {category} will be automatically assigned.</span>
                </div>
              )}

              {customImageMode === 'upload' && (
                <div className="p-4 border-2 border-dashed border-white/40 text-center bg-[#141416]">
                  <Upload className="w-5 h-5 text-[#E63946] mx-auto mb-2" />
                  <label className="cursor-pointer text-xs font-mono uppercase tracking-wider text-white hover:underline">
                    Browse & Upload Image
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                  {imageUrl && (
                    <p className="text-xs text-emerald-400 font-mono mt-2">✓ Image attached!</p>
                  )}
                </div>
              )}

              {customImageMode === 'url' && (
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="Paste image link (e.g. https://...)"
                  className="w-full px-3 py-2 border-2 border-white bg-[#141416] text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#E63946]"
                />
              )}
            </div>

            {/* Optional Campus Seller Info */}
            <div className="pt-4 border-t-2 border-white/20 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-white/70 mb-1">Seller Name</label>
                <input
                  type="text"
                  value={sellerName}
                  onChange={(e) => setSellerName(e.target.value)}
                  placeholder="Rahul S."
                  className="w-full px-3 py-2 border-2 border-white text-xs bg-[#141416] text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-white/70 mb-1">Hostel / Location</label>
                <input
                  type="text"
                  value={sellerLocation}
                  onChange={(e) => setSellerLocation(e.target.value)}
                  placeholder="Hostel 4, Room 102"
                  className="w-full px-3 py-2 border-2 border-white text-xs bg-[#141416] text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-white/70 mb-1">WhatsApp / Phone</label>
                <input
                  type="text"
                  value={sellerContact}
                  onChange={(e) => setSellerContact(e.target.value)}
                  placeholder="+91 98765 00000"
                  className="w-full px-3 py-2 border-2 border-white text-xs bg-[#141416] text-white focus:outline-none"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn-primary w-full py-4 text-sm font-bold uppercase tracking-wider mt-4"
            >
              <span>Publish Listing</span>
            </button>
          </form>

        </div>
      </div>
    </section>
  );
};

