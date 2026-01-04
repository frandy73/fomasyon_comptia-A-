import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion } from '../types';

const getAI = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("ATANSYON: API_KEY pa jwenn. Si w ap teste lokalman, asire w ou konfigire anviwònman w lan.");
  }
  return new GoogleGenAI({ apiKey: apiKey || "" });
};

const modelName = 'gemini-3-flash-preview';

/**
 * Jenere kontni yon leson ak yon estrikti klè.
 */
export const getLessonContent = async (topicPrompt: string): Promise<string> => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: modelName,
      contents: `Ou se yon pwofesè ekspè nan CompTIA A+ ki pale Kreyòl Ayisyen ak Anglè byen.
      
      Esplike sijè sa a yon fason ki klè, senp, epi pwofesyonèl pou yon debutan.
      TRÈ ENPÒTAN: 
      1. Ekri tout esplikasyon an an **KREYÒL AYISYEN**.
      2. Garde tèm teknik yo an **ANGLÈ**, men esplike yo an Kreyòl.
      3. Itilize fòma Markdown.
      
      Sijè: ${topicPrompt}
      
      Estrikti:
      1. **Entwodiksyon**
      2. **Konsèp Kle**
      3. **Detay Teknik**
      4. **Konsèy pou Egzamen**`,
      config: {
        temperature: 0.3,
      }
    });
    return response.text || "Eskize m, mwen pa t ka jenere kontni an.";
  } catch (error: any) {
    console.error("Erè Gemini Lesson:", error);
    if (!process.env.API_KEY) {
      return "## 🛑 API Key Manke\nTanpri mete yon API Key valid nan anviwònman ou pou AI a ka travay.";
    }
    return "Erè nan chajman kou a. Verifye koneksyon entènèt ou.";
  }
};

/**
 * Jenere yon TP (Travay Pratik).
 */
export const getPracticalLab = async (labPrompt: string): Promise<string> => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: modelName,
      contents: `Jenere yon TP (Travay Pratik) an Kreyòl Ayisyen baze sou: "${labPrompt}".`,
      config: { temperature: 0.5 }
    });
    return response.text || "Pa ka jenere TP a kounye a.";
  } catch (error) {
    return "Erè teknik nan preparasyon TP a.";
  }
};

/**
 * Jenere yon kesyon kwiz an fòma JSON.
 */
export const generateQuizQuestion = async (topicTitle: string, difficulty: 'Easy' | 'Medium' | 'Hard', isExamMode: boolean = false): Promise<QuizQuestion | null> => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: modelName,
      contents: `Jenere yon kesyon QCM pou CompTIA A+ sou "${topicTitle}". 
      Ekri kesyon an ak esplikasyon an an KREYÒL AYISYEN. 
      Retounen JSON valid sèlman.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: { type: Type.ARRAY, items: { type: Type.STRING } },
            correctAnswerIndex: { type: Type.INTEGER },
            explanation: { type: Type.STRING }
          },
          required: ["question", "options", "correctAnswerIndex", "explanation"]
        }
      }
    });
    
    return JSON.parse(response.text) as QuizQuestion;
  } catch (error) {
    console.error("Erè Kwiz:", error);
    return null;
  }
};

/**
 * Tuteur AI pou poze kesyon.
 */
export const askTutor = async (question: string, context: string): Promise<string> => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: modelName,
      contents: `Kontèks: ${context}\nKesyon etidyan an: ${question}\nReponn an Kreyòl kout e klè.`,
    });
    return response.text || "Mwen pa t ka jwenn yon repons.";
  } catch (e) {
    return "Tuteur a gen yon ti pwoblèm koneksyon.";
  }
};