import React from 'react';
import { Language } from '../types/yurt';
import { UI_TRANSLATIONS } from '../data/translations';
import { TundukEmblem } from './KyrgyzOrnaments';

interface FooterProps {
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({ language }) => {
  const t = UI_TRANSLATIONS[language];

  const links = [
    { id: 'home', label: t.nav.home },
    { id: 'explore', label: t.nav.explore },
    { id: 'architecture', label: t.nav.architecture },
    { id: 'build', label: t.nav.build },
    { id: 'tour', label: t.nav.tour },
    { id: 'culture', label: t.nav.culture },
    { id: 'quiz', label: t.nav.quiz },
  ];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="bg-[#172D27] text-[#F6F0E5] border-t border-[#E9D8B8]/15 py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#E9D8B8]/15">
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-3">
              <TundukEmblem size={28} className="text-[#E9D8B8]" />
              <span className="font-serif text-2xl font-semibold text-[#E9D8B8]">
                {t.footer.archiveTitle}
              </span>
            </div>
            <p className="text-sm text-[#F6F0E5]/75 leading-relaxed max-w-md">
              {t.footer.description}
            </p>
          </div>

          <div className="md:col-span-6">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[#E9D8B8] mb-4">
              {t.footer.sectionsTitle}
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-sm">
              {links.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.id);
                    }}
                    className="text-[#F6F0E5]/80 hover:text-[#E9D8B8] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#E9D8B8]/70">
          <span>{t.footer.copyright}</span>
          <span>{t.footer.heritageNote}</span>
        </div>
      </div>
    </footer>
  );
};
