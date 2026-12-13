import React, { useState } from 'react';
import { Language } from '../types/yurt';
import { UI_TRANSLATIONS } from '../data/translations';
import { CULTURE_CHAPTERS } from '../data/yurtContent';
import { OrnamentDivider, OrnamentMotifIcon, TundukEmblem } from './KyrgyzOrnaments';

interface CultureSectionProps {
  language: Language;
}

export const CultureSection: React.FC<CultureSectionProps> = ({ language }) => {
  const t = UI_TRANSLATIONS[language];
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activeZoneIdx, setActiveZoneIdx] = useState(0);

  return (
    <section id="culture" className="py-20 sm:py-28 bg-[#F6F0E5] text-[#172D27]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Header */}
        <div className="max-w-3xl mb-16">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#963E32] mb-2">
            {t.culture.kicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#172D27] mb-4">
            {t.culture.title}
          </h2>
          <p className="text-base sm:text-lg text-[#172D27]/80 leading-relaxed">
            {t.culture.subtitle}
          </p>
        </div>

        {/* 5 Editorial Documentary Chapters */}
        <div className="space-y-20">
          {CULTURE_CHAPTERS.map((chapter, idx) => {
            const imageFirst = idx % 2 === 0;
            const imgBroken = failedImages[chapter.id];
            return (
              <article
                key={chapter.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch border-t border-[#986B45]/25 pt-12"
              >
                {/* Documentary Photo Column */}
                <figure
                  className={`lg:col-span-6 flex flex-col ${
                    imageFirst ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden border border-[#986B45]/25 bg-[#E9D8B8]">
                    {!imgBroken ? (
                      <img
                        src={chapter.image}
                        alt={chapter.imageCaption[language]}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [chapter.id]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#E9D8B8] to-[#986B45]/30">
                        <TundukEmblem size={48} className="text-[#963E32] mb-3" />
                        <span className="font-serif text-xl text-[#172D27]">
                          {chapter.title[language]}
                        </span>
                      </div>
                    )}
                  </div>
                  <figcaption className="text-xs font-serif italic text-[#172D27]/70 mt-2.5">
                    {chapter.imageCaption[language]}
                  </figcaption>
                </figure>

                {/* Narrative Essay Column */}
                <div
                  className={`lg:col-span-6 flex flex-col justify-between ${
                    imageFirst ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3 text-xs font-mono tracking-widest uppercase text-[#963E32] mb-2 tabular-nums">
                      <span>{chapter.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{chapter.subtitle[language]}</span>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#172D27] mb-5">
                      {chapter.title[language]}
                    </h3>

                    <p className="font-serif italic text-xl text-[#172D27]/90 leading-relaxed mb-6 pb-5 border-b border-[#986B45]/20">
                      {chapter.summary[language]}
                    </p>

                    <div className="space-y-4 max-w-prose">
                      {chapter.paragraphs.map((para, pIdx) => (
                        <p
                          key={pIdx}
                          className={`text-sm sm:text-base text-[#172D27]/85 leading-[1.75] ${
                            pIdx === 0
                              ? 'first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[#963E32]'
                              : ''
                          }`}
                        >
                          {para[language]}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-[#986B45]/20 flex items-baseline justify-between gap-4 text-xs sm:text-sm">
                    <span className="uppercase tracking-wider font-semibold text-[#986B45]">
                      {chapter.keyFactLabel[language]}
                    </span>
                    <span className="font-medium text-[#172D27]">
                      {chapter.keyFactValue[language]}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <OrnamentDivider className="my-20" />

        {/* Traditional Kyrgyz Ornaments Archive */}
        <div className="mb-20">
          <div className="max-w-2xl mb-10">
            <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#172D27] mb-3">
              {t.culture.ornamentTitle}
            </h3>
            <p className="text-sm sm:text-base text-[#172D27]/80 leading-relaxed">
              {t.culture.ornamentSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.culture.ornaments.map((orn, idx) => (
              <div
                key={orn.name}
                className="rounded-lg border border-[#986B45]/25 bg-[#FBF8F2] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="w-16 h-16 mb-5 text-[#963E32]">
                    <OrnamentMotifIcon index={idx} className="w-full h-full" />
                  </div>
                  <h4 className="font-serif text-2xl font-semibold text-[#172D27] mb-1">
                    {orn.name}
                  </h4>
                  <p className="text-xs font-medium text-[#986B45] mb-3">{orn.kyrgyz}</p>
                  <p className="text-sm text-[#172D27]/85 leading-relaxed">{orn.meaning}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sacred Interior Spatial Plan (Tör, Epchi Jak, Er Jak, Kolomto) */}
        <div className="rounded-xl border border-[#986B45]/25 bg-[#172D27] text-[#F6F0E5] p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-[#E9D8B8] mb-3">
                {t.culture.spatialTitle}
              </h3>
              <p className="text-sm sm:text-base text-[#F6F0E5]/80 leading-relaxed mb-6">
                {t.culture.spatialSubtitle}
              </p>

              {/* Interactive Circular Floorplan Diagram */}
              <div className="max-w-xs mx-auto">
                <svg
                  viewBox="0 0 260 260"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Kyrgyz yurt interior floorplan diagram"
                >
                  {/* Outer circle */}
                  <circle
                    cx="130"
                    cy="130"
                    r="112"
                    fill="#17243B"
                    stroke="#E9D8B8"
                    strokeWidth="2.5"
                  />
                  {/* Tör (Top sector) */}
                  <path
                    d="M130 130 L51 51 A112 112 0 0 1 209 51 Z"
                    fill={activeZoneIdx === 0 ? '#963E32' : '#E9D8B8'}
                    fillOpacity={activeZoneIdx === 0 ? 0.85 : 0.12}
                    stroke="#E9D8B8"
                    strokeOpacity="0.35"
                    className="cursor-pointer transition-opacity"
                    onClick={() => setActiveZoneIdx(0)}
                  />
                  {/* Epchi Jak (Right sector) */}
                  <path
                    d="M130 130 L209 51 A112 112 0 0 1 209 209 Z"
                    fill={activeZoneIdx === 1 ? '#963E32' : '#E9D8B8'}
                    fillOpacity={activeZoneIdx === 1 ? 0.85 : 0.12}
                    stroke="#E9D8B8"
                    strokeOpacity="0.35"
                    className="cursor-pointer transition-opacity"
                    onClick={() => setActiveZoneIdx(1)}
                  />
                  {/* Er Jak (Left sector) */}
                  <path
                    d="M130 130 L51 209 A112 112 0 0 1 51 51 Z"
                    fill={activeZoneIdx === 2 ? '#963E32' : '#E9D8B8'}
                    fillOpacity={activeZoneIdx === 2 ? 0.85 : 0.12}
                    stroke="#E9D8B8"
                    strokeOpacity="0.35"
                    className="cursor-pointer transition-opacity"
                    onClick={() => setActiveZoneIdx(2)}
                  />
                  {/* Kolomto Hearth (Center) */}
                  <circle
                    cx="130"
                    cy="130"
                    r="30"
                    fill={activeZoneIdx === 3 ? '#963E32' : '#986B45'}
                    stroke="#E9D8B8"
                    strokeWidth="2"
                    className="cursor-pointer"
                    onClick={() => setActiveZoneIdx(3)}
                  />
                  {/* Bosogo doorway at bottom */}
                  <rect x="108" y="232" width="44" height="14" fill="#E9D8B8" rx="2" />
                  <text
                    x="130"
                    y="42"
                    textAnchor="middle"
                    fill="#F6F0E5"
                    fontSize="11"
                    fontWeight="600"
                    className="pointer-events-none"
                  >
                    ТӨР
                  </text>
                  <text
                    x="204"
                    y="134"
                    textAnchor="middle"
                    fill="#F6F0E5"
                    fontSize="10"
                    fontWeight="600"
                    className="pointer-events-none"
                  >
                    ЭПЧИ
                  </text>
                  <text
                    x="56"
                    y="134"
                    textAnchor="middle"
                    fill="#F6F0E5"
                    fontSize="10"
                    fontWeight="600"
                    className="pointer-events-none"
                  >
                    ЭР ЖАК
                  </text>
                  <text
                    x="130"
                    y="134"
                    textAnchor="middle"
                    fill="#F6F0E5"
                    fontSize="10"
                    fontWeight="600"
                    className="pointer-events-none"
                  >
                    ОЧОК
                  </text>
                  <text
                    x="130"
                    y="224"
                    textAnchor="middle"
                    fill="#E9D8B8"
                    fontSize="9"
                    className="pointer-events-none"
                  >
                    БОСОГО
                  </text>
                </svg>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#E9D8B8]/15 border-y border-[#E9D8B8]/15">
              {t.culture.spatialZones.map((zone, idx) => {
                const active = activeZoneIdx === idx;
                return (
                  <button
                    key={zone.name}
                    type="button"
                    onClick={() => setActiveZoneIdx(idx)}
                    className={`w-full text-left py-4 px-4 transition-colors ${
                      active ? 'bg-[#E9D8B8]/12' : 'hover:bg-[#E9D8B8]/5'
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <span className="font-serif text-xl sm:text-2xl font-semibold text-[#E9D8B8]">
                        {zone.name}
                      </span>
                      <span className="text-xs text-[#E9D8B8]/70">{zone.kyrgyz}</span>
                    </div>
                    <p className="text-sm text-[#F6F0E5]/85 leading-relaxed">{zone.role}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
