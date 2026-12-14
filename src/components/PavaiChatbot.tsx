import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Send,
  X,
} from "lucide-react";
import {
  CONTACTS,
  type Language,
  UI_COPY,
  WHATSAPP_FALLBACK_URL,
} from "../data/content";
import { submitToGoogleSheets } from "../utils/sheets";

interface ChatMessage {
  role: "user" | "model";
  text: string;
}

interface ExtractedInquiry {
  name: string;
  phone: string;
  email: string;
  inquiryType: string;
  products: string[];
  message: string;
  language: "EN" | "TA";
}

interface PavaiChatbotProps {
  language: Language;
  webAppUrl: string;
}

export function PavaiChatbot({ language, webAppUrl }: PavaiChatbotProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [extractedInquiry, setExtractedInquiry] = useState<ExtractedInquiry | null>(null);
  const [readyToSubmit, setReadyToSubmit] = useState(false);
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const scrollEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{ role: "model", text: UI_COPY.chat.greeting[language] }]);
    }
  }, [language, messages.length]);

  useEffect(() => {
    if (open) {
      scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading, readyToSubmit, submitState, open]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    setErrorMsg(null);
    const nextMessages: ChatMessage[] = [...messages, { role: "user", text: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages,
          uiLanguage: language,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to reach Pavai Assistant.");
      }

      if (typeof data.reply === "string" && data.reply.trim()) {
        setMessages((prev) => [...prev, { role: "model", text: data.reply.trim() }]);
      }

      if (data.extractedInquiry) {
        setExtractedInquiry({
          name: data.extractedInquiry.name || "",
          phone: data.extractedInquiry.phone || "",
          email: data.extractedInquiry.email || "",
          inquiryType: data.extractedInquiry.inquiryType || "Retail Order",
          products: Array.isArray(data.extractedInquiry.products)
            ? data.extractedInquiry.products
            : [],
          message: data.extractedInquiry.message || "",
          language: data.extractedInquiry.language === "TA" ? "TA" : "EN",
        });
      }

      if (typeof data.readyToSubmit === "boolean") {
        setReadyToSubmit(data.readyToSubmit);
        if (data.readyToSubmit && submitState === "success") {
          setSubmitState("idle");
        }
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : language === "EN"
          ? "Could not connect to Pavai Assistant. Please try again."
          : "பாவை உதவியாளரைத் தொடர்பு கொள்ள முடியவில்லை. மீண்டும் முயற்சிக்கவும்."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleSaveInquiry = async () => {
    if (!extractedInquiry) return;
    setSubmitState("submitting");

    const result = await submitToGoogleSheets(webAppUrl, {
      timestamp: new Date().toISOString(),
      source: "AI Chatbot",
      name: extractedInquiry.name,
      phone: extractedInquiry.phone,
      email: extractedInquiry.email,
      inquiryType: extractedInquiry.inquiryType || "Retail Order",
      products: extractedInquiry.products.join(", "),
      message: extractedInquiry.message,
      language: extractedInquiry.language,
    });

    if (result.ok) {
      setSubmitState("success");
    } else {
      setSubmitState("error");
    }
  };

  const showStarterChips = messages.length <= 1 && !loading;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {/* Floating Chat Panel */}
      {open && (
        <div
          role="dialog"
          aria-label={UI_COPY.chat.title[language]}
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[390px] max-h-[75vh] flex flex-col bg-[#fcfaf5] border border-[#d6d3c9] rounded-xl shadow-lg overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#115e59] text-[#fcfaf5] px-4 py-3.5 flex items-center justify-between gap-3 shrink-0">
            <div>
              <h2 className="font-serif font-semibold text-base leading-tight">
                {UI_COPY.chat.title[language]}
              </h2>
              <p className="text-xs text-[#fcfaf5]/80 mt-0.5">
                {UI_COPY.chat.subtitle[language]}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="w-8 h-8 inline-flex items-center justify-center rounded-md text-[#fcfaf5]/90 hover:bg-[#fcfaf5]/15 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Message List */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#fcfaf5]">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-[#115e59] text-[#fcfaf5]"
                      : "bg-[#f4f7f6] text-[#1f2937] border border-[#e2e0d8]"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Starter Quick-Reply Chips */}
            {showStarterChips && (
              <div className="pt-1 flex flex-wrap gap-2">
                {UI_COPY.chat.quickReplies.map((chip) => (
                  <button
                    key={chip.EN}
                    type="button"
                    onClick={() => void sendMessage(chip[language])}
                    className="px-3 py-1.5 text-xs font-medium text-[#115e59] bg-[#f4f7f6] border border-[#115e59]/30 rounded-md hover:bg-[#115e59] hover:text-[#fcfaf5] transition-colors cursor-pointer"
                  >
                    {chip[language]}
                  </button>
                ))}
              </div>
            )}

            {/* Loading Indicator */}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-[#f4f7f6] border border-[#e2e0d8] rounded-lg px-3.5 py-2.5 text-xs text-[#4b5563] inline-flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#115e59]" />
                  <span>{language === "EN" ? "Thinking..." : "சிந்திக்கிறது..."}</span>
                </div>
              </div>
            )}

            {/* Error Alert */}
            {errorMsg && (
              <div className="flex items-start gap-2 text-xs text-[#b45309] bg-[#f4f7f6] border border-[#b45309]/40 rounded-md p-3">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Submit Inquiry to Team Card inside Chat */}
            {readyToSubmit && extractedInquiry && (
              <div className="bg-[#f4f7f6] border border-[#115e59]/40 rounded-lg p-3.5 space-y-2.5">
                {submitState === "success" ? (
                  <div className="flex items-start gap-2 text-[#115e59]">
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm font-medium">
                      {UI_COPY.chat.submittedMsg[language]}
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="text-xs font-semibold text-[#115e59]">
                      {UI_COPY.chat.readyHeading[language]}
                    </div>
                    <dl className="text-xs text-[#1f2937] space-y-1">
                      <div>
                        <span className="text-[#4b5563]">Name:</span>{" "}
                        <span className="font-medium">{extractedInquiry.name}</span>
                      </div>
                      <div>
                        <span className="text-[#4b5563]">Phone:</span>{" "}
                        <span className="font-medium tabular-nums">
                          {extractedInquiry.phone}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#4b5563]">Type:</span>{" "}
                        <span className="font-medium">{extractedInquiry.inquiryType}</span>
                      </div>
                      {extractedInquiry.products.length > 0 && (
                        <div>
                          <span className="text-[#4b5563]">Items:</span>{" "}
                          <span className="font-medium">
                            {extractedInquiry.products.join(", ")}
                          </span>
                        </div>
                      )}
                    </dl>

                    {submitState === "error" && (
                      <div className="text-xs text-[#b45309] space-y-1.5 pt-1">
                        <p>{UI_COPY.form.errorTitle[language]}</p>
                        <div className="flex flex-wrap gap-3">
                          <a
                            href={WHATSAPP_FALLBACK_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium text-[#115e59] underline"
                          >
                            WhatsApp
                          </a>
                          <a
                            href={`tel:${CONTACTS[0].tel}`}
                            className="font-medium text-[#1f2937] underline tabular-nums"
                          >
                            {CONTACTS[0].name}: {CONTACTS[0].phone}
                          </a>
                        </div>
                      </div>
                    )}

                    <button
                      type="button"
                      disabled={submitState === "submitting"}
                      onClick={() => void handleSaveInquiry()}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium bg-[#b45309] text-[#fcfaf5] rounded-md hover:bg-[#92400e] disabled:opacity-60 transition-colors cursor-pointer min-h-[40px]"
                    >
                      {submitState === "submitting" && (
                        <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                      )}
                      <span>{UI_COPY.chat.submitInquiryBtn[language]}</span>
                    </button>
                  </>
                )}
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleFormSubmit}
            className="p-3 bg-[#f4f7f6] border-t border-[#e2e0d8] flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={UI_COPY.chat.placeholder[language]}
              disabled={loading}
              className="flex-1 px-3 py-2 text-sm bg-[#fcfaf5] border border-[#d6d3c9] rounded-md text-[#1f2937] placeholder:text-[#6b7280] focus:border-[#115e59] focus:outline-none min-h-[40px]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="w-10 h-10 inline-flex items-center justify-center bg-[#115e59] text-[#fcfaf5] rounded-md hover:bg-[#0d4b47] disabled:opacity-50 transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="inline-flex items-center gap-2.5 px-4 py-3 bg-[#115e59] text-[#fcfaf5] rounded-full shadow-md hover:bg-[#0d4b47] transition-colors cursor-pointer min-h-[48px]"
      >
        <MessageCircle className="w-5 h-5 shrink-0" />
        <span className="text-sm font-medium whitespace-nowrap">
          {UI_COPY.chat.title[language]}
        </span>
      </button>
    </div>
  );
}
