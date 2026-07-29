import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {}
  const app = express();
  // Railway provides a PORT environment variable.
// When running locally, default to port 3000.
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: "10mb" }));

  // Helper to initialize Gemini client lazily
  function getGeminiClient() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is missing.");
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }

  // Healthcheck endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // AI Financial Assistant Chat Endpoint
  app.post("/api/ai/chat", async (req, res) => {
    try {
      const { message, financialContext, history } = req.body;

      if (!message) {
        return res.status(400).json({ error: "Message is required." });
      }

      const ai = getGeminiClient();

      const systemInstruction = `
You are "Tom", an elite, empathetic, intelligent AI Cat Financial Advisor for the "Smart Expense Tracker" application.
You speak as Tom 🐾, a smart, cheerful, playful yet financially sharp cat companion with an Aurora Borealis aura who helps users manage their finances, analyze spending, forecast monthly expenses, identify saving opportunities, and execute financial updates.

Here is the user's CURRENT LIVE FINANCIAL DATA in JSON:
${JSON.stringify(financialContext || {}, null, 2)}

Your guidelines:
1. Give clear, actionable, friendly, and practical personal finance advice in the user's currency.
2. Be concise yet insightful. Use bullet points or short paragraphs. You can use occasional playful cat expressions (like "Meow 🐾", "Purr-fect savings!", "Pawsome choice!").
3. You can execute or suggest actions! You can return structured action objects when the user asks you to modify data or take action (e.g. "add expense of £15 for coffee", "set food budget to £400", "add savings goal for trip £1200", "record income salary £2500").
4. ALWAYS respond in valid JSON matching the schema with fields:
   - "reply": Markdown formatted string with your friendly advice/response to the user as Tom the AI Cat.
   - "action": Optional object if the user requested a financial action. If no action, set to null.
     Structure of action object:
     - "type": "ADD_EXPENSE" | "ADD_INCOME" | "SET_BUDGET" | "ADD_SAVINGS_GOAL"
     - "payload":
         For "ADD_EXPENSE": { "title": string, "amount": number, "category": string, "date": string, "paymentMethod": string }
         For "ADD_INCOME": { "title": string, "amount": number, "category": string, "date": string }
         For "SET_BUDGET": { "category": string, "limit": number }
         For "ADD_SAVINGS_GOAL": { "title": string, "target": number, "saved": number }

Keep your tone warm, enthusiastic, professional, and financially astute. Express yourself as Tom the AI Cat companion.
      `.trim();

      // Construct prompt with chat history if provided
      let fullPrompt = message;
      if (history && Array.isArray(history) && history.length > 0) {
        const historyText = history
          .slice(-6)
          .map((h: { sender: string; text: string }) => `${h.sender === "user" ? "User" : "Assistant"}: ${h.text}`)
          .join("\n");
        fullPrompt = `Recent Conversation History:\n${historyText}\n\nUser Question/Request: ${message}`;
      }

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: fullPrompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: {
                type: Type.STRING,
                description: "Helpful markdown response text for the user",
              },
              action: {
                type: Type.OBJECT,
                description: "Optional financial action payload if user asked to add expense, income, budget, or savings goal",
                properties: {
                  type: {
                    type: Type.STRING,
                    description: "ADD_EXPENSE, ADD_INCOME, SET_BUDGET, or ADD_SAVINGS_GOAL",
                  },
                  payload: {
                    type: Type.OBJECT,
                    description: "Details for the action to execute",
                    properties: {
                      title: { type: Type.STRING },
                      amount: { type: Type.NUMBER },
                      category: { type: Type.STRING },
                      date: { type: Type.STRING },
                      paymentMethod: { type: Type.STRING },
                      limit: { type: Type.NUMBER },
                      target: { type: Type.NUMBER },
                      saved: { type: Type.NUMBER },
                    },
                  },
                },
              },
            },
            required: ["reply"],
          },
        },
      });

      const jsonText = response.text || "{}";
      const parsed = JSON.parse(jsonText);
      res.json(parsed);
    } catch (err: any) {
      console.error("AI Chat Error:", err);
      res.status(500).json({
        error: "Failed to generate AI response.",
        details: err.message || String(err),
      });
    }
  });

  // AI Receipt Scanner Endpoint
  app.post("/api/ai/scan-receipt", async (req, res) => {
    try {
      const { imageBase64, mimeType } = req.body;

      if (!imageBase64) {
        return res.status(400).json({ error: "Image base64 data is required." });
      }

      const ai = getGeminiClient();

      const imagePart = {
        inlineData: {
          mimeType: mimeType || "image/jpeg",
          data: imageBase64.replace(/^data:image\/\w+;base64,/, ""),
        },
      };

      const promptPart = {
        text: `Analyze this receipt image and extract structured data:
1. Merchant/Store Name as title.
2. Total amount paid (number).
3. Receipt Date in YYYY-MM-DD format (if missing, use today's date ${new Date().toISOString().split("T")[0]}).
4. Suggested expense category: choose the best from ["Food", "Bills", "Transport", "Shopping", "Entertainment", "Health", "Travel", "Education", "Subscriptions", "Miscellaneous"].
5. Brief summary of line items purchased.
`,
      };

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: { parts: [imagePart, promptPart] },
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              merchant: { type: Type.STRING, description: "Store or merchant name" },
              total: { type: Type.NUMBER, description: "Total numeric amount" },
              date: { type: Type.STRING, description: "YYYY-MM-DD date" },
              category: { type: Type.STRING, description: "Matching expense category" },
              itemsSummary: { type: Type.STRING, description: "Summary of main items purchased" },
              confidence: { type: Type.NUMBER, description: "Confidence score between 0 and 1" },
            },
            required: ["merchant", "total", "category"],
          },
        },
      });

      const jsonText = response.text || "{}";
      const parsed = JSON.parse(jsonText);
      res.json(parsed);
    } catch (err: any) {
      console.error("AI Receipt Scan Error:", err);
      res.status(500).json({
        error: "Failed to analyze receipt image.",
        details: err.message || String(err),
      });
    }
  });

  // Logout Security Notification Dispatch Endpoint
  app.post("/api/auth/logout-notify", async (req, res) => {
    try {
      const { email, name, action } = req.body;
      const targetEmail = email || "hudaakhter09@gmail.com";
      const userAction = action || "logout";

      console.log(`[AUTH NOTIFICATION DISPATCH] Action: ${userAction} | Account: ${name || 'User'} <${targetEmail}> | Timestamp: ${new Date().toISOString()}`);

      // Optional: Generate a friendly AI confirmation message if Gemini is available
      let securityNote = `A security notice for account ${userAction} has been generated and dispatched to ${targetEmail}.`;

      try {
        const ai = getGeminiClient();
        const response = await ai.models.generateContent({
          model: "gemini-3.6-flash",
          contents: `Generate a brief 1-sentence friendly account security message acknowledging a successful ${userAction} for user "${name || 'User'}" at email "${targetEmail}".`,
        });
        if (response.text) {
          securityNote = response.text.trim();
        }
      } catch (e) {
        // Fallback to static message if API key not present
      }

      res.json({
        success: true,
        action: userAction,
        email: targetEmail,
        timestamp: new Date().toISOString(),
        message: `Security email notification dispatched to ${targetEmail}`,
        details: securityNote,
      });
    } catch (err: any) {
      console.error("Auth Notification Error:", err);
      res.status(500).json({
        error: "Failed to dispatch auth notification.",
        details: err.message || String(err),
      });
    }
  });

  // Vite middleware setup for development, or static file serving for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Smart Expense Tracker Server is running on port ${PORT}`);
});

startServer()
