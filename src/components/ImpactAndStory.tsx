import { type Language, METRICS, UI_COPY } from "../data/content";

interface ImpactAndStoryProps {
  language: Language;
}

export function ImpactAndStory({ language }: ImpactAndStoryProps) {
  return (
    <>
      {/* Impact Metric Strip */}
      <section
        id="impact"
        className="bg-[#f4f7f6] border-b border-[#e2e0d8] py-12 sm:py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#b45309] mb-1.5">
                {UI_COPY.impact.sectionLabel[language]}
              </p>
              <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#1f2937]">
                {UI_COPY.impact.heading[language]}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {METRICS.map((metric) => (
              <div
                key={metric.value + metric.label.EN}
                className="bg-[#fcfaf5] border border-[#e2e0d8] rounded-lg p-6"
              >
                <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#115e59] tabular-nums mb-2">
                  {metric.value}
                </div>
                <div className="text-sm font-semibold text-[#1f2937] leading-snug mb-1">
                  {metric.label[language]}
                </div>
                <div className="text-xs text-[#4b5563]">
                  {metric.detail[language]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Story Section */}
      <section
        id="story"
        className="bg-[#fcfaf5] border-b border-[#e2e0d8] py-14 sm:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-wide text-[#b45309] mb-2">
                {UI_COPY.story.sectionLabel[language]}
              </p>
              <h2 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-4xl text-[#1f2937] leading-tight">
                {UI_COPY.story.heading[language]}
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5">
              {UI_COPY.story.paragraphs[language].map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base sm:text-[17px] leading-relaxed text-[#4b5563] max-w-[68ch]"
                >
                  {paragraph}
                </p>
              ))}

              {/* Clean Horizontal Journey Rail */}
              <div className="pt-6 mt-6 border-t border-[#e2e0d8] grid grid-cols-2 sm:grid-cols-4 gap-6">
                {UI_COPY.story.timeline.map((step) => (
                  <div key={step.period}>
                    <div className="text-sm font-semibold text-[#115e59] tabular-nums mb-1">
                      {step.period}
                    </div>
                    <div className="text-xs text-[#4b5563] leading-snug">
                      {step.label[language]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
