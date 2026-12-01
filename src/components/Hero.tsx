import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, ChevronDown, Share2, Check } from 'lucide-react';
import { WEDDING_COUPLE } from '../data/weddingData';
import { Countdown } from './Countdown';
import { MandirShikharDivider } from './RamMandirMotifs';

export const Hero: React.FC = () => {
  const [copiedShare, setCopiedShare] = useState(false);

  const scrollToCeremonies = () => {
    const el = document.querySelector('#ceremonies');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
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
        // Fallback to clipboard if dismissed or unavailable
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
    <section id="hero" className="relative min-h-screen pt-28 pb-16 flex flex-col justify-center items-center overflow-x-clip">
      {/* Background Royal Palace Courtyard & Luminous Silk Atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="sticky top-0 h-[100svh] w-full bg-cover bg-center opacity-60 transition-opacity duration-1000"
          style={{ backgroundImage: `url('/assets/landing_hero_bg.jpg')` }}
        />
      </div>

      {/* Personalized Couple Photo Background: Romantic Embrace */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
          <img
            src="/assets/couple/couple_romantic_embrace.jpg"
            alt="Abhishek & Sakshi"
            className="w-full h-full object-cover object-[46%_20%] sm:object-top opacity-30 sm:opacity-20 filter contrast-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF9]/85 via-[#FFFDF9]/50 to-[#FFFDF9]/90" />
        </div>
      </div>

      {/* Delicate Royal Mandala Watermark Pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035] bg-repeat"
        style={{ backgroundImage: `url('/assets/royal_mandala_pattern.png')` }}
      />

      {/* Ambient Lighting & Top Golden Radiance */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[340px] sm:w-[900px] h-[350px] sm:h-[550px] bg-gold/20 rounded-full blur-[90px] sm:blur-[140px]" />
        <div className="absolute bottom-10 left-1/4 w-[280px] sm:w-[500px] h-[280px] sm:h-[500px] bg-burgundy/10 rounded-full blur-[80px] sm:blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center">
        {/* Sacred Mantra Header */}
        <div className="flex items-center gap-2 mb-1 text-burgundy font-serif font-bold text-base sm:text-xl tracking-widest">
          <span className="text-gold text-sm sm:text-base">✦</span>
          <span>{WEDDING_COUPLE.invitationMantra}</span>
          <span className="text-gold text-sm sm:text-base">✦</span>
        </div>

        {/* Ayodhya Ram Mandir Sacred Blessing */}
        <div className="text-marigold-saffron font-serif font-semibold text-xs sm:text-sm tracking-widest mb-2">
          {WEDDING_COUPLE.ramMandirMantra}
        </div>

        {/* Tagline */}
        <p className="font-cormorant italic text-base sm:text-lg text-[#6B5349] tracking-wider mb-2 font-medium">
          {WEDDING_COUPLE.tagline}
        </p>

        {/* Ayodhya Ram Mandir Shikhar & Deepotsav Divider */}
        <MandirShikharDivider className="w-64 sm:w-80 my-3" />

        {/* Visual Focal Point: Regal Couple Typography */}
        <motion.div
          initial={{ opacity: 0.95, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="my-3 sm:my-4"
        >
          <h1 className="font-script text-6xl sm:text-8xl md:text-9xl text-gold font-normal leading-none drop-shadow-md tracking-tight">
            Abhishek
          </h1>
          <div className="my-1 sm:my-2 flex items-center justify-center gap-3">
            <span className="h-[1px] w-12 sm:w-20 bg-gold/50" />
            <span className="font-serif italic text-2xl sm:text-4xl text-burgundy font-bold">&amp;</span>
            <span className="h-[1px] w-12 sm:w-20 bg-gold/50" />
          </div>
          <h1 className="font-script text-6xl sm:text-8xl md:text-9xl text-gold font-normal leading-none drop-shadow-md tracking-tight">
            Sakshi
          </h1>
        </motion.div>

        {/* Invitation Text */}
        <p className="max-w-xl font-cormorant text-base sm:text-xl text-[#4A3830] leading-relaxed my-4 italic px-4 font-medium">
          “Together with our families, we invite you to celebrate the beginning of our forever.”
        </p>

        {/* Auspicious Dates & Location Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 my-2">
          <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-champagne/80 border border-gold/50 shadow-sm">
            <Calendar className="w-4 h-4 text-burgundy" />
            <span className="font-cinzel font-bold text-xs sm:text-sm text-burgundy tracking-wider">
              26 &amp; 27 January 2027
            </span>
          </div>

          <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-champagne/80 border border-gold/50 shadow-sm">
            <MapPin className="w-4 h-4 text-burgundy" />
            <span className="font-cinzel font-bold text-xs sm:text-sm text-burgundy tracking-wider">
              Bengaluru, Karnataka
            </span>
          </div>
        </div>

        {/* One-Tap Share Invitation Action */}
        <div className="mt-3">
          <button
            onClick={handleShareInvite}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-burgundy/90 hover:bg-burgundy text-white border border-gold/60 shadow-sm font-cinzel text-[11px] sm:text-xs font-semibold tracking-wider transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            {copiedShare ? (
              <>
                <Check className="w-3.5 h-3.5 text-gold" />
                <span>Invitation Link Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-gold" />
                <span>Share Wedding Invitation</span>
              </>
            )}
          </button>
        </div>

        {/* Live Dynamic Countdown Section */}
        <div className="w-full mt-8 sm:mt-12">
          <Countdown />
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={scrollToCeremonies}
          className="mt-10 sm:mt-14 flex flex-col items-center gap-1.5 text-burgundy hover:text-gold transition-colors group cursor-pointer"
        >
          <span className="font-cinzel text-xs font-semibold tracking-widest uppercase">
            Scroll to Celebrate
          </span>
          <ChevronDown className="w-4 h-4 animate-bounce text-gold" />
        </button>
      </div>
    </section>
  );
};
