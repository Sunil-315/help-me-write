import { GoogleGenAI } from "@google/genai";
import { Tone } from '../types';

// Initialize Gemini Client
// Note: In a real production app, ensure the API key is secure.
// For this demo, we use the injected process.env.API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-2.5-flash';

/**
 * Generates a rewrite of the provided text based on the selected tone.
 */
export const rewriteText = async (text: string, tone: Tone): Promise<string> => {
  if (!text.trim()) return "";

  let systemInstruction = "You are an expert writing assistant.";
  let prompt = "";

  switch (tone) {
    case Tone.STORY:
      prompt = `Rewrite the following text into a compelling, narrative story format. Use descriptive language and engaging pacing. \n\nText: "${text}"`;
      break;
    case Tone.FORMAL:
      prompt = `Rewrite the following text to be professional, formal, and polite. It should be suitable for business communication. \n\nText: "${text}"`;
      break;
    case Tone.FRIEND:
      prompt = `Rewrite the following text to be casual, friendly, and warm. It should sound like a text message or chat to a close friend. Use emojis if appropriate. \n\nText: "${text}"`;
      break;
    case Tone.GRAMMAR:
      prompt = `Correct the grammar, spelling, and punctuation of the following text. Do not significantly change the tone or style, just ensure it is grammatically perfect. \n\nText: "${text}"`;
      break;
    default:
      prompt = `Rewrite the following text: "${text}"`;
  }

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7, // Slightly creative but controlled
      }
    });

    return response.text || "Could not generate text.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to rewrite text. Please try again.");
  }
};