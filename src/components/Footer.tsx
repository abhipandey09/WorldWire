import React, { useState } from 'react';
import { Heart, Sparkles, ArrowUp, Share2, Check } from 'lucide-react';
import { WEDDING_COUPLE } from '../data/weddingData';
import { MandirShikharDivider, MandirSilhouetteBackdrop } from './RamMandirMotifs';

export const Footer: React.FC = () => {
  const [copiedShare, setCopiedShare] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShareInvite = async () => {
    const shareUrl = 'https://mytomboy360.com/';
    const shareText =
      'With the divine blessings of Prabhu Shri Ram, Maa Sita & our families, you are cordially invited to celebrate the wedding of Abhishek & Sakshi on 26 & 27 January 2027 in Bengaluru.';
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Abhishek & Sakshi | Wedding Invitation',
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    } catch {
      window.open(`https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <footer id="footer" className="relative bg-[#1A0B0F] text-ivory py-16 border-t-2 border-gold/50 overflow-hidden">
      {/* Personalized Couple Photo Background: Romantic Forever */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src="/assets/couple/couple_romantic_embrace.jpg"
          alt="Abhishek & Sakshi Forever"
          className="w-full h-full object-cover object-[50%_25%] opacity-15 filter brightness-75 contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A0B0F]/90 via-[#1A0B0F]/75 to-[#1A0B0F]" />
        <div className="absolute bottom-0 inset-x-0 flex justify-center">
          <MandirSilhouetteBackdrop className="w-full max-w-5xl opacity-[0.12]" />
        </div>
      </div>

      {/* Background Golden Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[320px] sm:w-[600px] h-64 bg-gold/10 rounded-full blur-[80px] sm:blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
        {/* Sacred Sub Mantras */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-gold font-serif font-bold text-sm tracking-widest mb-3">
          <span>{WEDDING_COUPLE.ramMandirMantra}</span>
          <span className="text-gold/60 hidden sm:inline">✦</span>
          <span>{WEDDING_COUPLE.subMantra}</span>
        </div>

        {/* Monogram */}
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-gold/80 overflow-hidden shadow-gold-glow mb-4 flex items-center justify-center bg-[#3D0A14]">
          <img
            src="/assets/logos/sa_logo.jpg"
            alt="SA Monogram"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Couple Names */}
        <h2 className="font-script text-4xl sm:text-6xl text-gold font-normal mb-2 drop-shadow">
          Abhishek <span className="font-serif text-2xl sm:text-3xl text-white/80">&amp;</span> Sakshi
        </h2>

        {/* Closing Blessing */}
        <p className="max-w-xl font-cormorant italic text-base sm:text-lg text-champagne/90 my-3 px-4 leading-relaxed">
          {WEDDING_COUPLE.closingBlessing}
        </p>

        {/* Dates & Location */}
        <p className="font-cinzel text-xs font-semibold text-gold/80 tracking-widest uppercase mt-2">
          {WEDDING_COUPLE.weddingDate} &bull; {WEDDING_COUPLE.location}
        </p>

        {/* Ayodhya Ram Mandir Shikhar Divider */}
        <MandirShikharDivider dark className="w-56 sm:w-72 my-6" />

        {/* Mandatory Requested Credit: Design & Developed by Abhishek */}
        <div className="py-2.5 px-6 rounded-full bg-burgundy/60 border border-gold/40 shadow-inner my-2">
          <p className="font-cinzel font-bold text-xs sm:text-sm tracking-wider text-gold flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span>Design &amp; Developed by Abhishek</span>
            <Sparkles className="w-3.5 h-3.5 text-gold" />
          </p>
        </div>

        {/* One-Tap Share Button */}
        <button
          onClick={handleShareInvite}
          className="mt-4 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gold/20 hover:bg-gold/30 border border-gold/60 text-gold font-cinzel text-xs font-semibold tracking-wider transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          {copiedShare ? (
            <>
              <Check className="w-3.5 h-3.5 text-gold" />
              <span>Invitation Link Copied!</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5 text-gold" />
              <span>Share Invitation</span>
            </>
          )}
        </button>

        {/* Domain Reference */}
        <p className="text-[11px] text-white/50 font-sans mt-4">
          <a
            href="https://mytomboy360.com"
            className="text-gold/80 hover:text-gold underline transition-colors"
          >
            mytomboy360.com
          </a>
        </p>

        {/* Back to Top Button */}
        <button
          onClick={scrollToTop}
          className="mt-8 flex items-center gap-1 text-xs text-gold/70 hover:text-gold font-cinzel tracking-wider transition-colors"
        >
          <span>Back to Top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  );
};
