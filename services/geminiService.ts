
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import type { CrowdData, GeneratedRiskAssessment } from '../types';
import { AlertLevel } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd handle this more gracefully.
  // For this context, we'll proceed, but API calls will fail.
  console.error("Gemini API key not found in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const model = "gemini-2.5-flash";

const riskAssessmentSchema = {
  type: Type.OBJECT,
  properties: {
    alertLevel: { 
      type: Type.STRING,
      enum: [AlertLevel.Info, AlertLevel.Yellow, AlertLevel.Orange, AlertLevel.Red],
      description: "The calculated risk level."
    },
    description: { 
      type: Type.STRING,
      description: "A concise, human-readable summary of the situation and the factors contributing to the risk level."
    },
    paMessage: {
      type: Type.STRING,
      description: "A clear, calm, and actionable message to be broadcast over a public announcement system. Should be multi-lingual (English and Hindi)."
    },
    dispatchMessage: {
        type: Type.STRING,
        description: "A concise instruction for security or volunteer staff to be dispatched to the location."
    }
  },
  required: ["alertLevel", "description", "paMessage", "dispatchMessage"],
};

export const generateRiskAssessment = async (data: CrowdData): Promise<GeneratedRiskAssessment> => {
  try {
    const prompt = `
      You are the core brain of 'Sea Sense', an AI crowd safety platform powered by Google's Vertex AI and Gemini models. Your task is to analyze real-time sensor data from a massive public gathering and provide a risk assessment.
      
      Current Sensor Data:
      - Crowd Density: ${data.density}% (percentage of maximum capacity in the area)
      - Crowd Flow: ${data.flow}% (0% is stagnant, 100% is free-flowing)
      - Noise Level: ${data.noiseLevel}% (0% is normal, 100% is high panic/distress)
      - Temperature: ${data.temperature}°C

      Based on this data, provide a structured risk assessment.
      - If density is high (>85) and flow is low (<20), the risk is at least Orange.
      - If noise level is high (>70), it indicates potential panic, increasing the risk level.
      - If density is over 95, flow is under 10, and noise is over 80, the risk is Red (imminent danger).
      - High temperature (>35°C) combined with high density is an additional risk factor.
      - Otherwise, assess the combination of factors to determine if the risk is Info, Yellow, or Orange.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: riskAssessmentSchema,
        temperature: 0.5,
      }
    });
    
    const jsonText = response.text;
    const assessment = JSON.parse(jsonText) as GeneratedRiskAssessment;

    // Basic validation
    if (!Object.values(AlertLevel).includes(assessment.alertLevel)) {
        console.warn("Received invalid alert level from API, defaulting to Info.");
        assessment.alertLevel = AlertLevel.Info;
    }

    return assessment;

  } catch (error) {
    console.error("Error generating risk assessment:", error);
    // Return a default error state
    return {
      alertLevel: AlertLevel.Red,
      description: "AI system communication error. Unable to fetch risk assessment.",
      paMessage: "Attention: We are experiencing a technical difficulty. Please remain calm and listen for further instructions.",
      dispatchMessage: "SYSTEM ALERT: AI Core is unresponsive. Investigate immediately."
    };
  }
};
