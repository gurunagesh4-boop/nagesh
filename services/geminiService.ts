import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, ThreatLevel } from "../types";

// Initialize Gemini client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeManifest = async (manifestContent: string): Promise<AnalysisResult> => {
  const prompt = `
    You are an expert Android Security Analyst and Malware Researcher. 
    Analyze the following Android Manifest XML (or permission list) for potential security threats.
    
    Task:
    1. Identify dangerous permissions (e.g., SMS, Location, System Alert).
    2. Analyze Intent Filters and Services for suspicious background activity.
    3. Determine a Risk Score (0-100), where 0 is safe and 100 is critical malware.
    4. Provide a verdict: SAFE, SUSPICIOUS, or MALICIOUS.
    5. List specific detected features explaining WHY they are risky.

    Input Data:
    ${manifestContent}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            verdict: {
              type: Type.STRING,
              enum: ["SAFE", "SUSPICIOUS", "MALICIOUS", "UNKNOWN"],
              description: "The overall security verdict."
            },
            riskScore: {
              type: Type.NUMBER,
              description: "A score from 0 to 100 indicating risk level."
            },
            summary: {
              type: Type.STRING,
              description: "A brief executive summary of the analysis."
            },
            detectedFeatures: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  feature: { type: Type.STRING, description: "The specific permission or component found." },
                  description: { type: Type.STRING, description: "Why this feature is relevant to the verdict." },
                  severity: { type: Type.STRING, enum: ["LOW", "MEDIUM", "HIGH"] },
                  type: { type: Type.STRING, enum: ["PERMISSION", "API_CALL", "BEHAVIOR"] }
                },
                required: ["feature", "description", "severity", "type"]
              }
            }
          },
          required: ["verdict", "riskScore", "summary", "detectedFeatures"]
        }
      }
    });

    if (!response.text) {
        throw new Error("No response from AI model.");
    }

    const result = JSON.parse(response.text) as AnalysisResult;
    // Add client-side timestamp
    result.timestamp = new Date().toISOString();
    return result;

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw new Error("Failed to analyze manifest. Ensure the input is valid and try again.");
  }
};