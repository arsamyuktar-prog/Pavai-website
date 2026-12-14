import { useState } from "react";
import { Menu, X } from "lucide-react";
import { type Language, UI_COPY } from "../data/content";

interface NavbarProps {
  language: Language;
  onToggleLanguage: (lang: Language) => void;
}

export function Navbar({ language, onToggleLanguage }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "#story", label: UI_COPY.nav.story[language] },
    { href: "#products", label: UI_COPY.nav.products[language] },
    { href: "#impact", label: UI_COPY.nav.impact[language] },
    { href: "#inquire", label: UI_COPY.nav.inquire[language] },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#fcfaf5]/95 backdrop-blur-sm border-b border-[#e2e0d8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand Zone */}
        <a
          href="#top"
          className="flex items-baseline gap-2.5 min-w-0 shrink-0 group"
          aria-label="Pavai Mahalir SHG Home"
        >
          <span className="font-serif font-semibold text-base sm:text-lg tracking-tight text-[#115e59] whitespace-nowrap">
            {UI_COPY.brandTitle[language]}
          </span>
          <span
            aria-hidden="true"
            className="hidden xl:inline text-[#b45309] font-light"
          >
            |
          </span>
          <span className="hidden xl:inline text-xs font-medium text-[#4b5563] whitespace-nowrap">
            {UI_COPY.brandSub[language]}
          </span>
        </a>

        {/* Navigation Links (Desktop) */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-[#1f2937]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-[#4b5563] hover:text-[#115e59] transition-colors py-1 border-b border-transparent hover:border-[#115e59]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions Zone */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {/* EN / தமிழ் Segmented Toggle */}
          <div
            role="group"
            aria-label="Language toggle"
            className="inline-flex items-center bg-[#f4f7f6] border border-[#e2e0d8] rounded-md p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => onToggleLanguage("EN")}
              aria-pressed={language === "EN"}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                language === "EN"
                  ? "bg-[#115e59] text-[#fcfaf5]"
                  : "text-[#4b5563] hover:text-[#115e59]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLanguage("TA")}
              aria-pressed={language === "TA"}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                language === "TA"
                  ? "bg-[#115e59] text-[#fcfaf5]"
                  : "text-[#4b5563] hover:text-[#115e59]"
              }`}
            >
              தமிழ்
            </button>
          </div>

          <a
            href="#inquire"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-medium bg-[#115e59] text-[#fcfaf5] rounded-md hover:bg-[#0d4b47] transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
          >
            {UI_COPY.nav.cta[language]}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#1f2937] hover:text-[#115e59] rounded-md cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#e2e0d8] bg-[#fcfaf5]">
          <nav
            aria-label="Mobile"
            className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="py-2.5 px-2 text-sm font-medium text-[#1f2937] hover:text-[#115e59] hover:bg-[#f4f7f6] rounded-md transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#inquire"
              onClick={handleNavClick}
              className="mt-2 inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium bg-[#115e59] text-[#fcfaf5] rounded-md hover:bg-[#0d4b47] transition-colors"
            >
              {UI_COPY.nav.cta[language]}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
