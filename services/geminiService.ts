import { GoogleGenAI, Type } from "@google/genai";
import { BusinessIdea } from "../types";

// Initialize Gemini
// Note: In a real environment, ensure process.env.API_KEY is available.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateDomainIdeas = async (): Promise<BusinessIdea[]> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Jesteś ekspertem od brandingu i startupów technologicznych.
      Domena "detoksAI.pl" jest na sprzedaż.
      Wymyśl 3 konkretne, innowacyjne pomysły na biznes, który mógłby funkcjonować pod tą domeną.
      Skup się na rynkach: Cyberbezpieczeństwo, Wellness Cyfrowe, Regulacje AI lub Oczyszczanie Danych.
      Odpowiedź musi być w formacie JSON.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "Krótka, chwytliwa nazwa pomysłu" },
              description: { type: Type.STRING, description: "Opis biznesu w 2 zdaniach" },
              targetAudience: { type: Type.STRING, description: "Grupa docelowa" }
            },
            required: ["title", "description", "targetAudience"]
          }
        }
      }
    });

    const jsonText = response.text;
    if (!jsonText) return [];
    
    return JSON.parse(jsonText) as BusinessIdea[];
  } catch (error) {
    console.error("Error generating ideas:", error);
    // Fallback data in case of API failure or missing key in demo environment
    return [
      {
        title: "Platforma Cyfrowego Dobrostanu",
        description: "Aplikacja monitorująca i ograniczająca wpływ algorytmów AI na zdrowie psychiczne użytkowników.",
        targetAudience: "Pokolenie Z, Rodzice"
      },
      {
        title: "Audyt Bezpieczeństwa AI",
        description: "Usługi konsultingowe sprawdzające modele AI firm pod kątem 'halucynacji' i toksycznych danych.",
        targetAudience: "Korporacje, FinTech"
      },
      {
        title: "Narzędzie do Czyszczenia Danych RODO",
        description: "Automatyzacja usuwania danych osobowych z dużych zbiorów treningowych dla sieci neuronowych.",
        targetAudience: "Firmy Software House, Data Scientists"
      }
    ];
  }
};