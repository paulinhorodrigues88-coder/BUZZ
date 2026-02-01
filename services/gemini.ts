
import { GoogleGenAI, Type } from "@google/genai";

export async function getHelpRecommendation(postContent: string) {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User is asking for help: "${postContent}". Provide a short, friendly recommendation (restaurant or recipe) as if you were a helpful community member.`,
      config: {
        maxOutputTokens: 200,
        temperature: 0.7,
      },
    });
    return response.text || "I hope someone can help you soon!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Wow, that sounds interesting! I bet the BUZZ community will have great suggestions.";
  }
}
