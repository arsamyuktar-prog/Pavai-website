import { ArrowRight } from "lucide-react";
import { HERO_IMAGE, type Language, UI_COPY } from "../data/content";
import { ProductImage } from "./ProductImage";

interface HeroProps {
  language: Language;
  onBulkInquiryClick: () => void;
}

export function Hero({ language, onBulkInquiryClick }: HeroProps) {
  return (
    <section
      id="top"
      className="bg-[#fcfaf5] border-b border-[#e2e0d8] py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#b45309] mb-4">
              {UI_COPY.hero.kicker[language]}
            </p>

            <h1 className="font-serif font-semibold text-[#1f2937] text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.15] tracking-tight mb-6">
              {UI_COPY.hero.headline[language]}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-[#4b5563] max-w-xl mb-8">
              {UI_COPY.hero.body[language]}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#115e59] text-[#fcfaf5] rounded-md hover:bg-[#0d4b47] transition-colors whitespace-nowrap min-h-[44px]"
              >
                <span>{UI_COPY.hero.primaryCta[language]}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>

              <button
                type="button"
                onClick={onBulkInquiryClick}
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[#115e59] border border-[#115e59] rounded-md hover:bg-[#f4f7f6] transition-colors whitespace-nowrap min-h-[44px] cursor-pointer"
              >
                {UI_COPY.hero.secondaryCta[language]}
              </button>
            </div>
          </div>

          {/* Hero Photography Column */}
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-full min-h-[280px] lg:min-h-[420px] rounded-lg overflow-hidden bg-[#f4f7f6] border border-[#e2e0d8]">
              <ProductImage
                src={HERO_IMAGE}
                alt={
                  language === "EN"
                    ? "Handmade products crafted by Pavai Mahalir SHG single women in Tamil Nadu"
                    : "தமிழக பாவை மகளிர் கூட்டமைப்பு தயாரித்த கைவினைப் பொருட்கள்"
                }
                className="w-full h-full object-cover"
                fallbackLabel="PAVAI MAHALIR SHG"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
