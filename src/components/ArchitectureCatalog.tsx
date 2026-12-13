import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Language, YurtPartId } from '../types/yurt';
import { UI_TRANSLATIONS } from '../data/translations';
import { YURT_COMPONENTS } from '../data/yurtContent';

interface ArchitectureCatalogProps {
  language: Language;
  selectedPart: YurtPartId;
  onInspectIn3D: (partId: YurtPartId) => void;
}

export const ArchitectureCatalog: React.FC<ArchitectureCatalogProps> = ({
  language,
  selectedPart,
  onInspectIn3D,
}) => {
  const t = UI_TRANSLATIONS[language];

  return (
    <section id="architecture" className="py-20 bg-[#172D27] text-[#F6F0E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#E9D8B8] mb-2">
            {t.architecture.kicker}
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F6F0E5] mb-4">
            {t.architecture.title}
          </h2>
          <p className="text-base text-[#F6F0E5]/80 leading-relaxed">
            {t.architecture.subtitle}
          </p>
        </div>

        <div className="divide-y divide-[#E9D8B8]/15 border-y border-[#E9D8B8]/15">
          {YURT_COMPONENTS.map((comp) => {
            const isSelected = comp.id === selectedPart;
            return (
              <div
                key={comp.id}
                className={`py-6 sm:py-8 px-4 sm:px-6 transition-colors ${
                  isSelected ? 'bg-[#E9D8B8]/8' : 'hover:bg-[#E9D8B8]/5'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-3">
                    <div className="text-xs font-mono tracking-widest text-[#E9D8B8]/70 tabular-nums mb-1">
                      {comp.order} · {comp.dimensions[language]}
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#E9D8B8]">
                      {comp.kyrgyzName}
                    </h3>
                    <p className="text-xs text-[#F6F0E5]/70 mt-0.5">{comp.englishName}</p>
                  </div>

                  <div className="lg:col-span-6 space-y-2">
                    <p className="text-sm sm:text-base text-[#F6F0E5]/90 leading-relaxed">
                      {comp.description[language]}
                    </p>
                    <p className="text-xs sm:text-sm text-[#E9D8B8]/80">
                      <span className="font-semibold text-[#E9D8B8]">
                        {t.explorer.materialLabel}:{' '}
                      </span>
                      {comp.material[language]}
                    </p>
                  </div>

                  <div className="lg:col-span-3 flex lg:justify-end">
                    <button
                      type="button"
                      onClick={() => onInspectIn3D(comp.id)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[#E9D8B8]/35 hover:bg-[#E9D8B8] hover:text-[#172D27] text-xs font-semibold tracking-wider text-[#E9D8B8] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
                    >
                      <span>{t.architecture.inspectIn3d}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
