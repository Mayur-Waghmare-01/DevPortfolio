
import { GoogleGenAI, Type } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async generateProjectExpansion(title: string, techStack: string[]): Promise<string> {
    const prompt = `Act as a senior game developer. Write a professional, 2-paragraph "Project Spotlight" for a portfolio piece titled "${title}" using these technologies: ${techStack.join(', ')}. Focus on technical challenges, performance optimization, and user immersion. Make it sound sophisticated and industry-ready.`;
    
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          temperature: 0.7,
        }
      });
      return response.text || "Failed to generate spotlight.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "AI services currently unavailable. Please try again later.";
    }
  }

  async summarizeAchievements(highlights: string[]): Promise<string> {
    const prompt = `Summarize these professional highlights into a single, punchy impact statement for a resume headline: ${highlights.join('. ')}`;
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });
      return response.text || "Accomplished developer with high technical impact.";
    } catch (error) {
      return "Experienced VR developer focused on immersive solutions.";
    }
  }

  async refineText(currentText: string, instruction: string): Promise<string> {
    const prompt = `Act as a professional portfolio editor. 
    Original text: "${currentText}"
    Instruction: "${instruction}"
    
    Rewrite the text following the instruction while maintaining a professional, technical, and engaging tone suitable for a senior XR developer portfolio. Return ONLY the rewritten text.`;
    
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          temperature: 0.7,
        }
      });
      return response.text || currentText;
    } catch (error) {
      console.error("Gemini Error:", error);
      return currentText;
    }
  }
}
