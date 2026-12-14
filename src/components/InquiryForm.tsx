import { useEffect, useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  CONTACTS,
  INQUIRY_TYPES,
  type Language,
  PRODUCTS,
  UI_COPY,
  WHATSAPP_FALLBACK_URL,
} from "../data/content";
import { submitToGoogleSheets } from "../utils/sheets";

interface InquiryFormProps {
  language: Language;
  webAppUrl: string;
  preselectedProducts: string[];
  preselectedInquiryType?:
    | "Retail Order"
    | "Bulk / Corporate Gifting"
    | "Donor / NGO Partnership";
  selectionVersion: number;
}

export function InquiryForm({
  language,
  webAppUrl,
  preselectedProducts,
  preselectedInquiryType,
  selectionVersion,
}: InquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [inquiryType, setInquiryType] = useState<string>("Retail Order");
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  useEffect(() => {
    if (selectionVersion === 0) return;
    if (preselectedProducts.length > 0) {
      setSelectedProducts((prev) => {
        const next = new Set(prev);
        for (const item of preselectedProducts) {
          next.add(item);
        }
        return Array.from(next);
      });
    }
    if (preselectedInquiryType) {
      setInquiryType(preselectedInquiryType);
    }
    if (status === "success") {
      setStatus("idle");
    }
  }, [selectionVersion, preselectedProducts, preselectedInquiryType]);

  const toggleProduct = (canonicalName: string) => {
    setSelectedProducts((prev) =>
      prev.includes(canonicalName)
        ? prev.filter((item) => item !== canonicalName)
        : [...prev, canonicalName]
    );
  };

  // Auto-detect language from Tamil script presence, otherwise active UI toggle
  const detectLanguage = (): "EN" | "TA" => {
    const tamilRegex = /[\u0B80-\u0BFF]/;
    if (tamilRegex.test(name) || tamilRegex.test(message)) {
      return "TA";
    }
    return language;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!name.trim()) {
      setValidationError(
        language === "EN"
          ? "Please enter your full name."
          : "தயவுசெய்து உங்கள் முழுப் பெயரை உள்ளிடவும்."
      );
      return;
    }

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 7) {
      setValidationError(
        language === "EN"
          ? "Please enter a valid phone or WhatsApp number."
          : "தயவுசெய்து சரியான தொலைபேசி அல்லது வாட்ஸ்அப் எண்ணை உள்ளிடவும்."
      );
      return;
    }

    setStatus("submitting");
    const detectedLang = detectLanguage();

    const result = await submitToGoogleSheets(webAppUrl, {
      timestamp: new Date().toISOString(),
      source: "Website Form",
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      inquiryType,
      products: selectedProducts.join(", "),
      message: message.trim(),
      language: detectedLang,
    });

    if (result.ok) {
      setStatus("success");
    } else {
      setStatus("error");
    }
  };

  const resetForm = () => {
    setName("");
    setPhone("");
    setEmail("");
    setInquiryType("Retail Order");
    setSelectedProducts([]);
    setMessage("");
    setValidationError(null);
    setStatus("idle");
  };

  return (
    <section
      id="inquire"
      className="bg-[#fcfaf5] py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Editorial Intro & Direct Contact Summary */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#b45309] mb-2">
              {UI_COPY.form.sectionLabel[language]}
            </p>
            <h2 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-4xl text-[#1f2937] mb-4">
              {UI_COPY.form.heading[language]}
            </h2>
            <p className="text-sm sm:text-base text-[#4b5563] leading-relaxed mb-8 max-w-md">
              {UI_COPY.form.subtitle[language]}
            </p>

            <div className="border-t border-[#e2e0d8] pt-6 space-y-4">
              <div className="text-xs font-semibold tracking-wider uppercase text-[#4b5563]">
                {UI_COPY.footer.contactsLabel[language]}
              </div>
              <div className="space-y-2.5">
                {CONTACTS.map((c) => (
                  <a
                    key={c.phone}
                    href={`tel:${c.tel}`}
                    className="flex items-center gap-2.5 text-sm text-[#1f2937] hover:text-[#115e59] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#115e59] shrink-0" />
                    <span className="font-medium">{c.name}</span>
                    <span className="text-[#4b5563]" aria-hidden="true">
                      ·
                    </span>
                    <span className="tabular-nums text-[#4b5563]">{c.phone}</span>
                  </a>
                ))}
              </div>
              <a
                href={WHATSAPP_FALLBACK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 text-sm font-medium text-[#115e59] hover:text-[#0d4b47] underline underline-offset-4"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{UI_COPY.form.whatsappCta[language]}</span>
              </a>
            </div>
          </div>

          {/* Right Form Container */}
          <div className="lg:col-span-7 bg-[#f4f7f6] border border-[#e2e0d8] rounded-lg p-6 sm:p-8">
            {status === "success" ? (
              <div className="py-6 space-y-4" role="status">
                <div className="flex items-center gap-3 text-[#115e59]">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <h3 className="font-serif font-semibold text-xl">
                    {UI_COPY.form.successTitle[language]}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#4b5563] leading-relaxed">
                  {UI_COPY.form.successBody[language]}
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-[#115e59] border border-[#115e59] rounded-md hover:bg-[#fcfaf5] transition-colors cursor-pointer"
                >
                  {UI_COPY.form.sendAnother[language]}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Fallback error banner with clickable WhatsApp / phone links */}
                {status === "error" && (
                  <div
                    role="alert"
                    className="bg-[#fcfaf5] border border-[#b45309]/40 rounded-md p-4 space-y-3"
                  >
                    <div className="flex items-start gap-2.5 text-[#b45309]">
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-[#1f2937]">
                          {UI_COPY.form.errorTitle[language]}
                        </p>
                        <p className="text-xs sm:text-sm text-[#4b5563] mt-0.5">
                          {UI_COPY.form.errorBody[language]}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 pl-7 text-xs sm:text-sm">
                      <a
                        href={WHATSAPP_FALLBACK_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[#115e59] underline underline-offset-4"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>{UI_COPY.form.whatsappCta[language]}</span>
                      </a>
                      {CONTACTS.map((c) => (
                        <a
                          key={c.phone}
                          href={`tel:${c.tel}`}
                          className="font-medium text-[#1f2937] hover:text-[#115e59] tabular-nums"
                        >
                          {c.name}: {c.phone}
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {validationError && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 text-sm text-[#b45309] bg-[#fcfaf5] border border-[#b45309]/40 rounded-md px-3.5 py-2.5"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{validationError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-sm font-medium text-[#1f2937] mb-1.5"
                    >
                      {UI_COPY.form.nameLabel[language]} <span className="text-[#b45309]">*</span>
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={UI_COPY.form.namePlaceholder[language]}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#fcfaf5] border border-[#d6d3c9] rounded-md text-[#1f2937] placeholder:text-[#6b7280] focus:border-[#115e59] focus:outline-none min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-phone"
                      className="block text-sm font-medium text-[#1f2937] mb-1.5"
                    >
                      {UI_COPY.form.phoneLabel[language]} <span className="text-[#b45309]">*</span>
                    </label>
                    <input
                      id="inquiry-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={UI_COPY.form.phonePlaceholder[language]}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#fcfaf5] border border-[#d6d3c9] rounded-md text-[#1f2937] placeholder:text-[#6b7280] focus:border-[#115e59] focus:outline-none tabular-nums min-h-[44px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block text-sm font-medium text-[#1f2937] mb-1.5"
                    >
                      {UI_COPY.form.emailLabel[language]}{" "}
                      <span className="text-xs font-normal text-[#4b5563]">
                        {UI_COPY.form.optional[language]}
                      </span>
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={UI_COPY.form.emailPlaceholder[language]}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#fcfaf5] border border-[#d6d3c9] rounded-md text-[#1f2937] placeholder:text-[#6b7280] focus:border-[#115e59] focus:outline-none min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-type"
                      className="block text-sm font-medium text-[#1f2937] mb-1.5"
                    >
                      {UI_COPY.form.typeLabel[language]}
                    </label>
                    <select
                      id="inquiry-type"
                      value={inquiryType}
                      onChange={(e) => setInquiryType(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#fcfaf5] border border-[#d6d3c9] rounded-md text-[#1f2937] focus:border-[#115e59] focus:outline-none min-h-[44px]"
                    >
                      {INQUIRY_TYPES.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label[language]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Product(s) of Interest Multi-select */}
                <fieldset>
                  <legend className="block text-sm font-medium text-[#1f2937] mb-2">
                    {UI_COPY.form.productsLabel[language]}
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {PRODUCTS.map((product) => {
                      const checked = selectedProducts.includes(product.canonicalName);
                      return (
                        <label
                          key={product.id}
                          className={`flex items-center gap-2.5 px-3 py-2.5 rounded-md border text-sm cursor-pointer transition-colors min-h-[42px] ${
                            checked
                              ? "bg-[#115e59]/8 border-[#115e59] text-[#115e59] font-medium"
                              : "bg-[#fcfaf5] border-[#d6d3c9] text-[#1f2937] hover:border-[#115e59]/60"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleProduct(product.canonicalName)}
                            className="w-4 h-4 accent-[#115e59] shrink-0"
                          />
                          <span className="leading-snug">{product.title[language]}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block text-sm font-medium text-[#1f2937] mb-1.5"
                  >
                    {UI_COPY.form.messageLabel[language]}
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={UI_COPY.form.messagePlaceholder[language]}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#fcfaf5] border border-[#d6d3c9] rounded-md text-[#1f2937] placeholder:text-[#6b7280] focus:border-[#115e59] focus:outline-none resize-y"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <span className="text-xs text-[#4b5563]">
                    {UI_COPY.form.langBadge[language]}:{" "}
                    <strong className="font-semibold text-[#115e59]">
                      {detectLanguage() === "TA" ? "TA (தமிழ்)" : "EN (English)"}
                    </strong>
                  </span>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#115e59] text-[#fcfaf5] rounded-md hover:bg-[#0d4b47] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
                  >
                    {status === "submitting" && (
                      <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                    )}
                    <span>
                      {status === "submitting"
                        ? UI_COPY.form.submitting[language]
                        : UI_COPY.form.submit[language]}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
