import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UserFormData, PlanData, Country } from "../types";

const generatePlanSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    titles: {
      type: Type.OBJECT,
      properties: {
        planTitle: { type: Type.STRING, description: "Main title of the document (e.g. 'Emergency Plan')." },
        coreKit: { type: Type.STRING, description: "Title for the core kit section." },
        accessibility: { type: Type.STRING, description: "Title for the accessibility section." },
        pets: { type: Type.STRING, description: "Title for the pets section." },
        notes: { type: Type.STRING, description: "Title for the notes section." }
      },
      required: ["planTitle", "coreKit", "accessibility", "pets", "notes"]
    },
    coreKit: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of core survival items."
    },
    accessibilityEssentials: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of items specifically for disability, health, or sensory needs."
    },
    petEssentials: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "List of items for pets and service animals, if applicable."
    },
    planNotes: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "3-5 distinct bullet points covering shelter ideas, communication plans, and transportation advice."
    }
  },
  required: ["titles", "coreKit", "accessibilityEssentials", "petEssentials", "planNotes"]
};

export const generateEmergencyPlan = async (formData: UserFormData): Promise<PlanData> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const systemInstruction = `
    You are an expert emergency preparedness assistant.
    Your goal is to generate a calm, clear, and accessible emergency kit checklist.
    
    Rules:
    1. Language: Generate ALL output content (items, notes, and titles) in ${formData.language}.
    2. Readability: Use simple, accessible language (6th-8th grade reading level).
    3. Context: Adhere to official guidance from FEMA/Ready.gov (US) and GetPrepared.gc.ca (Canada).
    4. Safety: Do NOT give medical advice. Do NOT suggest weapons.
    5. Transportation: If the user has a vehicle, suggest a 'Car Kit'. If they use public transit, prioritize 'Go-Bag' portability.
    6. Housing: If 'Apartment', consider stairs/elevator outages. If 'Rural', consider longer self-reliance.
    7. Formatting: Return a structured JSON response.
  `;

  const userPrompt = `
    Create an emergency plan for this household:
    - Country: ${formData.country}
    - Region/Zip: ${formData.zipCode}
    - Language: ${formData.language}
    - Housing: ${formData.housingType}
    - Transportation: ${formData.transportation}
    - Duration: ${formData.duration}
    - Household: ${formData.householdMembers.adults} adults, ${formData.householdMembers.children} children, ${formData.householdMembers.seniors} seniors.
    - Hazards: ${formData.hazards.join(', ') || 'General emergency'}.
    - Disabilities/Needs: ${formData.disabilities.join(', ') || 'None specified'}.
    - Pets: ${formData.hasPets ? `Yes (${formData.petDetails})` : 'No'}.
    - Storage: ${formData.storageConstraint}.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: generatePlanSchema,
        temperature: 0.3, 
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response generated from AI.");
    }
    
    return JSON.parse(text) as PlanData;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate plan. Please try again.");
  }
};