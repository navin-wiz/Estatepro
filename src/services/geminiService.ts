import { GoogleGenAI, Type } from "@google/genai";
import { Property, Lead, Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

const getLanguageName = (lang: Language) => {
  const names: Record<Language, string> = {
    en: 'English',
    hi: 'Hindi',
    bn: 'Bengali',
    mr: 'Marathi',
    te: 'Telugu',
    ta: 'Tamil'
  };
  return names[lang];
};

export const generateListing = async (property: Partial<Property>, lang: Language = 'en') => {
  const prompt = `
    Task: Generate a high-converting real estate listing in ${getLanguageName(lang)}.
    Input:
    Location: ${property.location}
    Property Type: ${property.type}
    Price: ${property.price}
    Size: ${property.size}
    Bedrooms: ${property.bedrooms}
    Bathrooms: ${property.bathrooms}
    Amenities: ${property.amenities?.join(', ')}
    Nearby Landmarks: ${property.landmarks?.join(', ')}
    
    IMPORTANT: The output MUST be in ${getLanguageName(lang)}.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          highlights: { type: Type.ARRAY, items: { type: Type.STRING } },
          keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
          instagram_caption: { type: Type.STRING },
          whatsapp_message: { type: Type.STRING },
        },
        required: ["title", "description", "highlights", "keywords", "instagram_caption", "whatsapp_message"],
      },
    },
  });

  return JSON.parse(response.text || "{}");
};

export const scoreLead = async (chat: string, lang: Language = 'en') => {
  const prompt = `
    Task: Analyze a real estate lead conversation and score intent.
    Input:
    Conversation: ${chat}
    Language of response: ${getLanguageName(lang)}
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          budget: { type: Type.STRING },
          intent_level: { type: Type.STRING },
          urgency: { type: Type.STRING },
          score: { type: Type.NUMBER },
          category: { type: Type.STRING },
          reason: { type: Type.STRING },
        },
        required: ["budget", "intent_level", "urgency", "score", "category", "reason"],
      },
    },
  });

  return JSON.parse(response.text || "{}");
};

export const generateFollowUp = async (lead: Lead, property: Property, context: string, days: number, lang: Language = 'en') => {
  const prompt = `
    Task: Generate a personalized follow-up message in ${getLanguageName(lang)}.
    Input:
    Lead Name: ${lead.name}
    Budget: ${lead.budget}
    Interested Property: ${property.title}
    Last Interaction Summary: ${context}
    Days Since Last Reply: ${days}
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });

  return response.text;
};

export const recommendProperties = async (lead: Lead, properties: Property[], lang: Language = 'en') => {
  const prompt = `
    Task: Recommend properties based on lead profile. Respond in ${getLanguageName(lang)}.
    Input:
    Budget: ${lead.budget}
    Preferred Location: ${lead.preferredLocation}
    Property Type: ${lead.propertyType}
    Past Behavior: ${lead.history.join(', ')}
    Available Properties: ${JSON.stringify(properties.map(p => ({ id: p.id, title: p.title, price: p.price, location: p.location })))}
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          recommendations: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING } 
          },
          reason: { type: Type.STRING },
        },
        required: ["recommendations", "reason"],
      },
    },
  });

  return JSON.parse(response.text || "{}");
};

export const analyzePropertyImage = async (imageBase64: string, lang: Language = 'en') => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [
        { text: `Task: Analyze property images and generate listing content in ${getLanguageName(lang)}. Identify property type, condition, and features. Focus only on visible elements.` },
        { inlineData: { data: imageBase64, mimeType: "image/jpeg" } }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          highlights: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        required: ["title", "description", "highlights"],
      },
    },
  });

  return JSON.parse(response.text || "{}");
};

export const replyToBuyer = async (message: string, propertyDetails: string, lang: Language = 'en') => {
  const prompt = `
    Task: Reply to a potential buyer in ${getLanguageName(lang)}.
    Input:
    User Message: ${message}
    Property Context: ${propertyDetails}
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });

  return response.text;
};
