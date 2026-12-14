import { Instagram, MapPin, Phone } from "lucide-react";
import {
  CONTACTS,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  type Language,
  UI_COPY,
} from "../data/content";

interface FooterProps {
  language: Language;
}

export function Footer({ language }: FooterProps) {
  return (
    <footer className="bg-[#115e59] text-[#fcfaf5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#fcfaf5]/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <h2 className="font-serif font-semibold text-2xl text-[#fcfaf5] tracking-tight">
              {UI_COPY.brandTitle[language]}
            </h2>
            <p className="text-sm text-[#fcfaf5]/85">
              {UI_COPY.brandSub[language]}
            </p>
            <div className="pt-2 flex items-start gap-2.5 text-sm text-[#fcfaf5]/85 max-w-sm">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#fcfaf5]/75" />
              <span>{UI_COPY.footer.location[language]}</span>
            </div>
          </div>

          {/* Direct Contacts Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#fcfaf5]/70 mb-4">
              {UI_COPY.footer.contactsLabel[language]}
            </h3>
            <ul className="space-y-3">
              {CONTACTS.map((person) => (
                <li key={person.phone}>
                  <a
                    href={`tel:${person.tel}`}
                    className="inline-flex items-center gap-2.5 text-sm text-[#fcfaf5] hover:underline underline-offset-4 transition-opacity"
                  >
                    <Phone className="w-4 h-4 text-[#fcfaf5]/75 shrink-0" />
                    <span className="font-medium">{person.name}</span>
                    <span className="text-[#fcfaf5]/70" aria-hidden="true">
                      ·
                    </span>
                    <span className="tabular-nums text-[#fcfaf5]/90">
                      {person.phone}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider uppercase text-[#fcfaf5]/70 mb-4">
              {UI_COPY.footer.socialLabel[language]}
            </h3>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 text-sm font-medium text-[#fcfaf5] hover:underline underline-offset-4"
            >
              <Instagram className="w-4 h-4 text-[#fcfaf5]/80 shrink-0" />
              <span>{INSTAGRAM_HANDLE}</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#fcfaf5]/75">
          <p>{UI_COPY.footer.copyright[language]}</p>
          <p>{UI_COPY.footer.location[language]}</p>
        </div>
      </div>
    </footer>
  );
}
