import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// API Routes
app.post("/api/ai-enhance", async (req, res) => {
  try {
    const { itemName, category, condition, currentDescription } = req.body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Return fallback enhanced draft if API key is not present
      return res.json({
        success: true,
        enhancedDescription: currentDescription 
          ? `${currentDescription} (Verified campus listing - well maintained, ideal for hostel/academic use).`
          : `Great condition ${itemName || 'item'} in ${category || 'General'} category. Perfect for campus students, lightly used during semesters with all essential parts intact.`,
        suggestedPrice: category === 'Books' ? 400 : category === 'Cycles' ? 3200 : category === 'Electronics' ? 800 : 500,
        tips: ["Include meeting point (e.g. Central Library / Main Hostel Gate)", "Mention if original bill/box is available"]
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `You are a helpful campus marketplace assistant for a college student app in India. 
Item Name: ${itemName || 'Campus item'}
Category: ${category || 'General'}
Condition: ${condition || 'Good'}
Current Description/Notes: ${currentDescription || 'None provided'}

Provide a JSON output with:
1. "enhancedDescription": A catchy, honest, 2-3 sentence description tailored for college students (mention suitability for hostel/exam prep/campus commute).
2. "suggestedPrice": A realistic estimated resale price integer in Indian Rupees (INR) for this used campus item.
3. "tips": Array of 2 quick selling tips for campus trade (e.g. best delivery spot like library or canteen).

Return strictly valid JSON without markdown wrapping.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text || "";
    const parsed = JSON.parse(text);

    return res.json({
      success: true,
      enhancedDescription: parsed.enhancedDescription || currentDescription,
      suggestedPrice: parsed.suggestedPrice || 500,
      tips: parsed.tips || ["Meet at popular campus landmarks for safe exchange"]
    });
  } catch (error: any) {
    console.error("Gemini AI API error:", error);
    return res.status(500).json({ 
      success: false, 
      error: error.message || "Failed to generate AI enhancements" 
    });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
