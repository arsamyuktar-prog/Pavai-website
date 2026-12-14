export interface InquiryPayload {
  timestamp: string;
  source: "Website Form" | "AI Chatbot";
  name: string;
  phone: string;
  email: string;
  inquiryType: string;
  products: string;
  message: string;
  language: "EN" | "TA";
}

export interface SubmitResult {
  ok: boolean;
  error?: string;
}

export async function submitToGoogleSheets(
  webAppUrl: string,
  payload: InquiryPayload
): Promise<SubmitResult> {
  const trimmedUrl = (webAppUrl || "").trim();

  if (
    !trimmedUrl ||
    trimmedUrl.includes("YOUR_DEPLOYMENT_ID") ||
    !trimmedUrl.startsWith("https://")
  ) {
    return {
      ok: false,
      error: "Google Sheets Web App URL is not yet configured.",
    };
  }

  try {
    const response = await fetch(trimmedUrl, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        ok: false,
        error: `Request returned status ${response.status}`,
      };
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Network error",
    };
  }
}
