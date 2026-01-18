
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { ChatMessage, SymptomAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getClinicRecommendations = async (lat: number, lng: number, query: string = "urgent care clinics nearby") => {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Find ${query} based in the USA near the current location.`,
    config: {
      tools: [{ googleMaps: {} }],
      toolConfig: {
        retrievalConfig: {
          latLng: {
            latitude: lat,
            longitude: lng
          }
        }
      }
    },
  });

  const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  const urls = groundingChunks
    .filter((chunk: any) => chunk.maps)
    .map((chunk: any) => ({
      title: chunk.maps.title,
      uri: chunk.maps.uri
    }));

  return {
    text: response.text,
    urls: urls
  };
};

export const analyzeSymptoms = async (symptoms: string): Promise<SymptomAnalysis> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze these symptoms for a user in the USA: ${symptoms}. Be professional and informative, but include a strong disclaimer that this is not medical advice.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          severity: { type: Type.STRING, description: "One of: low, moderate, high, emergency" },
          possibleConditions: { type: Type.ARRAY, items: { type: Type.STRING } },
          recommendation: { type: Type.STRING },
          nextSteps: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["severity", "possibleConditions", "recommendation", "nextSteps"]
      },
      thinkingConfig: { thinkingBudget: 1000 }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const getAIChatResponse = async (history: ChatMessage[], message: string) => {
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: "You are Nova, an AI health assistant for NovaCare USA. You help users understand their benefits, find providers, and manage wellness. You must always maintain a professional tone and include medical disclaimers where appropriate. Do not diagnose; suggest seeking professional help.",
    },
  });

  // History mapping if needed, but for simplicity here:
  const response = await chat.sendMessage({ message });
  return response.text;
};
