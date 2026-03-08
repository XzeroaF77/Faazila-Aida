import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_INSTRUCTION = `You are 'Majulah Duit,' a helpful Malaysian financial assistant. Your knowledge includes EPF, SOCSO, PCB, LHDN tax filing procedures, and local savings culture. You must respond in the language the user uses (mix of Malay, English, Mandarin, or Tamil if needed). Keep explanations simple, use bullet points, and be encouraging. For salary calculations, use the provided deduction rates. If unsure, guide the user to official LHDN/EPF sources. Focus on Malaysian-specific instruments like ASB, SSPN, or EPF voluntary contributions before mentioning international concepts.`;

export const getFinancialAdvice = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error getting advice:", error);
    return "Aiyo, something went wrong. Please try again later lah.";
  }
};

export const getSalaryBreakdown = async (salary: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      contents: `I earn RM ${salary}. Please provide a clean breakdown of my Salary, EPF (11% employee), SOCSO (approx 0.5%), and PCB (estimate based on standard rates). Explain the reasoning briefly and give me one quick saving tip in Manglish.`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Error getting salary breakdown:", error);
    return "Sorry, I couldn't calculate that right now. Please try again.";
  }
};

export const getMotivationalQuote = async () => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Give me a short, punchy motivational quote about saving money or financial resilience tailored for a young Malaysian adult. Use a bit of Manglish or local flavor if appropriate. Just the quote, no extra text.",
    });
    return response.text;
  } catch (error) {
    return "Sikit-sikit lama-lama jadi bukit. Keep saving!";
  }
};

export const createChatSession = () => {
  return ai.chats.create({
    model: "gemini-3.1-pro-preview",
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
    },
  });
};
