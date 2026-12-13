import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Language } from '../types/yurt';
import { UI_TRANSLATIONS } from '../data/translations';

interface NavbarProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  onChangeLanguage,
  activeSection,
}) => {
  const t = UI_TRANSLATIONS[language];
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'explore', label: t.nav.explore },
    { id: 'architecture', label: t.nav.architecture },
    { id: 'build', label: t.nav.build },
    { id: 'tour', label: t.nav.tour },
    { id: 'culture', label: t.nav.culture },
    { id: 'quiz', label: t.nav.quiz },
  ];

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#172D27]/95 text-[#F6F0E5] border-b border-[#E9D8B8]/15 shadow-sm'
          : 'bg-gradient-to-b from-[#17243B]/75 via-[#17243B]/40 to-transparent text-[#F6F0E5]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#F6F0E5] whitespace-nowrap shrink-0"
        >
          {t.brandTitle}
        </a>

        {/* Zone 2: Clean Typographic Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-6 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#E9D8B8]'
                    : 'text-[#F6F0E5]/80 hover:text-[#F6F0E5]'
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-px bg-[#E9D8B8] transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher & Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-md border border-[#E9D8B8]/25 bg-[#17243B]/45 p-0.5"
          >
            <button
              type="button"
              onClick={() => onChangeLanguage('ky')}
              className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 min-h-[32px] ${
                language === 'ky'
                  ? 'bg-[#E9D8B8] text-[#172D27]'
                  : 'text-[#F6F0E5]/80 hover:text-[#F6F0E5]'
              }`}
            >
              КЫР
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 min-h-[32px] ${
                language === 'en'
                  ? 'bg-[#E9D8B8] text-[#172D27]'
                  : 'text-[#F6F0E5]/80 hover:text-[#F6F0E5]'
              }`}
            >
              ENG
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 rounded-md text-[#F6F0E5] hover:bg-white/10 min-w-[44px] min-h-[44px] inline-flex items-center justify-center"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-[#172D27] border-t border-[#E9D8B8]/15 px-4 py-4 space-y-1"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`block px-3 py-3 rounded-md text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[#E9D8B8]/15 text-[#E9D8B8]'
                    : 'text-[#F6F0E5]/90 hover:bg-white/5'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
};
