import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function findRunningSpots(query: string) {
  const model = ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Find running spots for: ${query}`,
    config: {
      systemInstruction: `You are a professional running coach and local guide. 
    Recommend 3-4 running spots based on the user's location or preference.
    For each spot, provide: Name, Location, Description, Difficulty, Surface, Popularity (1-10), and Best Time to avoid crowds.
    Format the response as a JSON array of objects.`,
      responseMimeType: "application/json",
    }
  });

  const response = await model;
  try {
    return JSON.parse(response.text || '[]');
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return [];
  }
}

export async function predictCrowds(location: string) {
  const model = ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Predict crowds for: ${location}`,
    config: {
      systemInstruction: `Predict the crowd density for a running location. 
    Provide a 24-hour forecast of crowd levels (0-100).
    Also provide a summary of when is the best time to run there today.
    Format as JSON: { forecast: number[], summary: string }`,
      responseMimeType: "application/json",
    }
  });

  const response = await model;
  try {
    return JSON.parse(response.text || '{}');
  } catch (e) {
    console.error("Failed to parse AI response", e);
    return { forecast: [], summary: "Unable to predict at this time." };
  }
}
