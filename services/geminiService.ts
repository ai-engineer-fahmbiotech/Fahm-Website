
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ContactFormData } from '../types';

const MODEL_NAME = 'gemini-3-flash-preview';

export const generateContactConfirmation = async (formData: ContactFormData): Promise<string> => {
  if (!process.env.API_KEY) {
    console.error('API_KEY is not set in environment variables.');
    throw new Error('API key not configured. Cannot contact AI service.');
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    A potential partner or client has submitted a contact form to "Fahm", a sovereign biotechnology AI company in Saudi Arabia (Vision 2030).
    
    User Details:
    Name/Org: ${formData.name}
    Email: ${formData.email}
    Inquiry: "${formData.message}"

    Please generate a professional, high-tech, and slightly formal confirmation message.
    Tone: "Sovereign Health Intelligence", "National Security", "Future-Forward", "Resilient".
    
    Instructions:
    1. Acknowledge the receipt of their strategic inquiry.
    2. Address them by name.
    3. Assure them that the Fahm Strategic Partnerships team will review their request.
    4. Keep it concise (under 3 sentences).
    5. Do not use emojis.
  `;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        temperature: 0.7, 
      }
    });
    
    const text = response.text;

    if (!text) {
        console.error('Gemini API returned an empty response text.');
        throw new Error('Received an empty confirmation message from the AI service.');
    }
    return text;

  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw new Error('Failed to generate confirmation message due to an API error.');
  }
};
