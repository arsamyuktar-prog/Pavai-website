import { ArrowUpRight } from "lucide-react";
import { type Language, PRODUCTS, UI_COPY } from "../data/content";
import { ProductImage } from "./ProductImage";

interface ProductShowcaseProps {
  language: Language;
  onInquireProduct: (canonicalName: string) => void;
}

export function ProductShowcase({ language, onInquireProduct }: ProductShowcaseProps) {
  return (
    <section
      id="products"
      className="bg-[#f4f7f6] border-b border-[#e2e0d8] py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs font-medium tracking-wide text-[#b45309] mb-2">
            {UI_COPY.products.sectionLabel[language]}
          </p>
          <h2 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-4xl text-[#1f2937] mb-3">
            {UI_COPY.products.heading[language]}
          </h2>
          <p className="text-sm sm:text-base text-[#4b5563] leading-relaxed">
            {UI_COPY.products.subnote[language]}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {PRODUCTS.map((product) => (
            <article
              key={product.id}
              className="group bg-[#fcfaf5] border border-[#e2e0d8] rounded-lg overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#ebe9e1] border-b border-[#e2e0d8]">
                <ProductImage
                  src={product.image}
                  alt={product.alt[language]}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  fallbackLabel={product.title[language]}
                />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="text-xs text-[#4b5563] flex flex-wrap items-center gap-x-2 gap-y-1 mb-2">
                  <span>{product.category[language]}</span>
                  {product.variantMeta && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{product.variantMeta[language]}</span>
                    </>
                  )}
                </div>

                <h3 className="font-serif font-semibold text-xl text-[#1f2937] mb-2.5">
                  {product.title[language]}
                </h3>

                <p className="text-sm text-[#4b5563] leading-relaxed mb-4 flex-1">
                  {product.description[language]}
                </p>

                {product.footnote && (
                  <p className="text-xs text-[#115e59] font-medium tabular-nums mb-4">
                    {product.footnote[language]}
                  </p>
                )}

                <div className="pt-4 mt-auto border-t border-[#e2e0d8] flex items-center justify-between gap-3">
                  <span className="text-xs text-[#4b5563]">
                    {UI_COPY.products.pricingNote[language]}
                  </span>
                  <button
                    type="button"
                    onClick={() => onInquireProduct(product.canonicalName)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#115e59] text-[#fcfaf5] rounded-md hover:bg-[#0d4b47] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
                  >
                    <span>{UI_COPY.products.inquireBtn[language]}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
