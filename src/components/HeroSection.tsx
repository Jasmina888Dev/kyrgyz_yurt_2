import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Compass } from 'lucide-react';
import { Language } from '../types/yurt';
import { UI_TRANSLATIONS } from '../data/translations';
import { MEDIA_ASSETS } from '../data/yurtContent';
import { TundukEmblem } from './KyrgyzOrnaments';

interface HeroSectionProps {
  language: Language;
  onExploreClick: () => void;
  onHeritageClick: () => void;
}

const PARTICLES = [
  { left: '14%', top: '28%', delay: '0s', size: 4 },
  { left: '26%', top: '62%', delay: '1.8s', size: 3 },
  { left: '44%', top: '22%', delay: '3.2s', size: 5 },
  { left: '62%', top: '44%', delay: '0.9s', size: 3 },
  { left: '74%', top: '24%', delay: '2.5s', size: 4 },
  { left: '84%', top: '56%', delay: '4.1s', size: 3 },
  { left: '36%', top: '74%', delay: '2.1s', size: 4 },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  language,
  onExploreClick,
  onHeritageClick,
}) => {
  const t = UI_TRANSLATIONS[language];
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#17243B] text-[#F6F0E5] flex items-end"
    >
      {/* Slowly animated golden-hour Kyrgyz Yurt backdrop */}
      <div className="absolute inset-0 overflow-hidden">
        {!imgFailed ? (
          <img
            src={MEDIA_ASSETS.heroYurt}
            alt="Traditional Kyrgyz white felt yurt standing in the Tien Shan alpine meadow at golden hour"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-center hero-ken-burns"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#17243B] via-[#172D27] to-[#986B45]" />
        )}

        {/* Measured cinematic contrast scrim for >= 4.5:1 text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#17243B] via-[#17243B]/55 to-[#17243B]/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#172D27]/75 via-[#172D27]/25 to-transparent" />
      </div>

      {/* Subtle golden-hour floating dust particles */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
            }}
            className="absolute rounded-full bg-[#E9D8B8]/70 dust-mote"
          />
        ))}
      </div>

      {/* Foreground Museum Typography & Actions */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-14 sm:pb-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 text-xs sm:text-sm tracking-widest uppercase text-[#E9D8B8] mb-5"
          >
            <TundukEmblem size={24} className="text-[#E9D8B8] shrink-0" />
            <span>{t.hero.kicker}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(2.5rem,5.5vw,4.75rem)] font-semibold leading-[1.06] tracking-tight text-[#F6F0E5] mb-6"
          >
            {t.hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg text-[#F6F0E5]/90 leading-relaxed max-w-2xl mb-9"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[#963E32] hover:bg-[#7d3228] text-[#F6F0E5] text-sm font-semibold tracking-wider transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <Compass className="w-4 h-4 shrink-0" />
              <span>{t.hero.primaryCta}</span>
            </button>

            <button
              type="button"
              onClick={onHeritageClick}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border border-[#E9D8B8]/50 bg-[#17243B]/45 hover:bg-[#17243B]/75 text-[#E9D8B8] text-sm font-semibold tracking-wider transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
            >
              <span>{t.hero.secondaryCta}</span>
              <ArrowDownRight className="w-4 h-4 shrink-0" />
            </button>
          </motion.div>

          <div className="mt-12 pt-6 border-t border-[#E9D8B8]/20 flex flex-wrap items-center justify-between gap-4 text-xs tracking-wider uppercase text-[#E9D8B8]/75">
            <span>{t.hero.archiveNote}</span>
            <span className="tabular-nums">41.8° N · 75.2° E · 3,016 m</span>
          </div>
        </div>
      </div>
    </section>
  );
};
