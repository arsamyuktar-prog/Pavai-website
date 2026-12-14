import { useState } from "react";
import { type Language } from "./data/content";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ImpactAndStory } from "./components/ImpactAndStory";
import { ProductShowcase } from "./components/ProductShowcase";
import { InquiryForm } from "./components/InquiryForm";
import { Footer } from "./components/Footer";
import { PavaiChatbot } from "./components/PavaiChatbot";

/**
 * Configure your deployed Google Apps Script Web App URL here.
 * Every inquiry from both the Website Form and the AI Chatbot
 * will be sent as a POST request (Content-Type: text/plain;charset=utf-8)
 * with JSON body directly to this endpoint.
 */
export const GOOGLE_SHEETS_WEBAPP_URL =
  "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec";

export default function App() {
  const [language, setLanguage] = useState<Language>("EN");
  const [preselectedProducts, setPreselectedProducts] = useState<string[]>([]);
  const [preselectedInquiryType, setPreselectedInquiryType] = useState<
    "Retail Order" | "Bulk / Corporate Gifting" | "Donor / NGO Partnership" | undefined
  >(undefined);
  const [selectionVersion, setSelectionVersion] = useState(0);

  const scrollToInquiry = () => {
    const el = document.getElementById("inquire");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleInquireProduct = (canonicalName: string) => {
    setPreselectedProducts([canonicalName]);
    setPreselectedInquiryType(undefined);
    setSelectionVersion((v) => v + 1);
    scrollToInquiry();
  };

  const handleBulkInquiryClick = () => {
    setPreselectedProducts([]);
    setPreselectedInquiryType("Bulk / Corporate Gifting");
    setSelectionVersion((v) => v + 1);
    scrollToInquiry();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fcfaf5] text-[#1f2937]">
      <Navbar language={language} onToggleLanguage={setLanguage} />

      <main className="flex-1">
        <Hero
          language={language}
          onBulkInquiryClick={handleBulkInquiryClick}
        />

        <ImpactAndStory language={language} />

        <ProductShowcase
          language={language}
          onInquireProduct={handleInquireProduct}
        />

        <InquiryForm
          language={language}
          webAppUrl={GOOGLE_SHEETS_WEBAPP_URL}
          preselectedProducts={preselectedProducts}
          preselectedInquiryType={preselectedInquiryType}
          selectionVersion={selectionVersion}
        />
      </main>

      <Footer language={language} />

      <PavaiChatbot
        language={language}
        webAppUrl={GOOGLE_SHEETS_WEBAPP_URL}
      />
    </div>
  );
}
