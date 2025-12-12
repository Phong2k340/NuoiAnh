import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { GEMINI_SYSTEM_INSTRUCTION } from '../constants';

const apiKey = process.env.API_KEY || '';

// Initialize the client. Note: In a real environment, handle the missing key gracefully UI-side.
const ai = new GoogleGenAI({ apiKey });

export const generatePersuasiveReason = async (): Promise<{ text: string; emoji: string }> => {
  if (!apiKey) {
    // Fallback if no API key is present
    return {
      text: "Chưa nhập API Key nên hổng nghĩ ra lý do được, nhưng mà cứ donate đi nha! 🥺",
      emoji: "💸"
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: 'Hãy cho anh một lý do thật thuyết phục để người ta donate cho anh ngay bây giờ.',
      config: {
        systemInstruction: GEMINI_SYSTEM_INSTRUCTION,
        temperature: 1.1, // High creativity
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: {
              type: Type.STRING,
              description: 'Lý do xin tiền ngắn gọn, hài hước',
            },
            emoji: {
              type: Type.STRING,
              description: 'Một emoji phù hợp nhất với lý do',
            },
          },
          required: ['text', 'emoji'],
        },
      },
    });

    const jsonStr = response.text || '{}';
    const result = JSON.parse(jsonStr);
    
    return {
      text: result.text || "Hết văn rồi, donate đại đi!",
      emoji: result.emoji || "🤔"
    };

  } catch (error) {
    console.error("Error generating content:", error);
    return {
      text: "Mạng lag quá không load được văn mẫu, nhưng bụng anh thì đang đói thật.",
      emoji: "🐛"
    };
  }
};