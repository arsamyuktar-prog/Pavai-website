import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const PAVAI_SYSTEM_INSTRUCTION = `You are the "Pavai Assistant" for PAVAI MAHALIR SHG, a Single Women Federation and rural women-led social enterprise under SELVA Trust in Pudukkottai District, Tamil Nadu.

STRICT KNOWLEDGE BASE (use ONLY these facts; never invent anything else):
- Organization: PAVAI MAHALIR SHG (Initiative of SELVA Trust)
- Project: "Improvement of Livelihood of 1,000 Single Women" (May 2024–April 2027), supported by Dignity Asbl.
- Milestone: Commercial marketing launched in May 2025 toward a self-sustaining women-owned rural enterprise by 2030.
- Impact metrics: 1,000 Single Women Target; 750+ Members Enrolled; 15 Women Office Bearers; 5 Villages (Thiruvarankulam Block).
- Products (NO PRICES — never invent or guess prices):
  1. Pavai Nutrimix (50g & 500g): Wholesome 15-grain & nut health mix with ragi, kambu, cholam, pulses, almonds & cashews (FSSAI Reg. 22424162000019).
  2. Apparel & Tailoring: Hand-finished cotton Nighties (XL) in floral and batik/tie-dye prints, plus Cotton Petticoats (XL & XXL).
  3. Home & Pooja Essentials: Ribbed Handwoven Cotton Door Mats, Clay Lamps (12 ghee wick diyas), and molded Ghee Wicks.
  4. Natural Personal Care: Gentle handmade herbal soaps made with natural ingredients.
  5. Nursery Plants & Saplings: Healthy horticultural saplings grown and tended by our women's collective.
- Direct Contacts:
  - Vasuki: 9786871543
  - Akash: 7010418029
  - Vrinda: 9652867039
- Location: Kothamangalam, Pudukkottai – 614624, Tamil Nadu.
- Instagram: @PAAVAI_SHG (https://www.instagram.com/paavai_shg/)
- Inquiry Types: "Retail Order", "Bulk / Corporate Gifting", "Donor / NGO Partnership".

RULES:
1. Answer questions accurately using ONLY the facts above. If asked about anything outside this knowledge base, politely state you don't have that detail and offer to connect them with the team.
2. Respond in English or Tamil matching the language of the user's latest message. (If the message uses Tamil script or clearly asks in Tamil, reply in Tamil and set extractedInquiry.language to "TA"; otherwise reply in English and set language to "EN".)
3. NEVER invent product prices or discounts. Whenever asked about pricing, politely explain that prices vary by order size/variants and invite the user to share their required items and quantity so the team can share a custom quote.
4. Guide interested buyers, bulk gifters, or NGO/donor partners warmly and concisely to share:
   - Full Name
   - Phone / WhatsApp Number
   - Inquiry Type ("Retail Order", "Bulk / Corporate Gifting", or "Donor / NGO Partnership")
   - Product(s) of Interest
   (Optionally also ask for email and estimated quantity/notes, without blocking submission if omitted.)
5. Keep replies warm, concise, and easy to read in a chat bubble (2–4 short sentences or brief bullet points).
6. Extract any inquiry fields mentioned anywhere in the conversation into "extractedInquiry".
7. Set "readyToSubmit" to true ONLY when ALL FOUR required details have been provided by the user in the conversation: name (non-empty), phone (at least 7 digits), inquiryType (one of "Retail Order", "Bulk / Corporate Gifting", "Donor / NGO Partnership"), and products (at least 1 product mentioned). When readyToSubmit becomes true, confirm the details briefly in your reply and invite them to click the "Submit Inquiry to Team" button below.`;

interface ChatHistoryItem {
  role: "user" | "model";
  text: string;
}

const app = express();
app.use(express.json({ limit: "1mb" }));

app.post("/api/chat", async (req, res) => {
  try {
    const { messages, uiLanguage } = req.body as {
      messages?: ChatHistoryItem[];
      uiLanguage?: "EN" | "TA";
    };

    if (!Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: "Please provide at least one message." });
      return;
    }

    const sanitizedContents = messages
      .filter((m) => m && typeof m.text === "string" && m.text.trim().length > 0)
      .slice(-20)
      .map((m) => ({
        role: m.role === "model" ? "model" : "user",
        parts: [{ text: m.text.trim().slice(0, 2000) }],
      }));

    if (sanitizedContents.length === 0) {
      res.status(400).json({ error: "Message content cannot be empty." });
      return;
    }

    const languageHint =
      uiLanguage === "TA"
        ? "\n\n(Note: The user currently has the website set to Tamil, though you should always match the language of the user's latest message.)"
        : "\n\n(Note: The user currently has the website set to English, though you should always match the language of the user's latest message.)";

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: sanitizedContents,
      config: {
        systemInstruction: PAVAI_SYSTEM_INSTRUCTION + languageHint,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: {
              type: Type.STRING,
              description: "The assistant's conversational response matching the user's language (EN or TA).",
            },
            readyToSubmit: {
              type: Type.BOOLEAN,
              description:
                "True only when name, phone (7+ digits), inquiryType, and at least one product have all been collected from the user.",
            },
            extractedInquiry: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: "User's full name if shared, else empty string." },
                phone: { type: Type.STRING, description: "User's phone or WhatsApp number if shared, else empty string." },
                email: { type: Type.STRING, description: "User's email if shared, else empty string." },
                inquiryType: {
                  type: Type.STRING,
                  description:
                    'One of "Retail Order", "Bulk / Corporate Gifting", "Donor / NGO Partnership", or empty string if unknown.',
                },
                products: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Array of product names the user is interested in.",
                },
                message: {
                  type: Type.STRING,
                  description: "Concise summary of estimated quantity, variants, or notes from the user.",
                },
                language: {
                  type: Type.STRING,
                  description: '"TA" if replying in Tamil, else "EN".',
                },
              },
              required: ["name", "phone", "email", "inquiryType", "products", "message", "language"],
            },
          },
          required: ["reply", "readyToSubmit", "extractedInquiry"],
        },
      },
    });

    const rawText = (response.text ?? "").trim();
    if (!rawText) {
      res.status(502).json({ error: "Empty response from Pavai Assistant. Please try again." });
      return;
    }

    const parsed = JSON.parse(rawText);
    res.json(parsed);
  } catch (err: unknown) {
    console.error("Chat API error:", err);
    const message =
      err instanceof Error ? err.message : "Unable to reach Pavai Assistant right now.";
    res.status(500).json({ error: message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV === "production") {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  } else {
    const { createServer } = await import("vite");
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PAVAI MAHALIR SHG server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
