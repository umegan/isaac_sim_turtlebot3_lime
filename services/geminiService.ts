import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from '../types';

let genAI: GoogleGenAI | null = null;

const getGenAI = () => {
  if (!genAI) {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      console.error("API_KEY is missing from environment variables");
      throw new Error("API Key not found");
    }
    genAI = new GoogleGenAI({ apiKey });
  }
  return genAI;
};

export const generateChatResponse = async (
  history: ChatMessage[],
  userMessage: string
): Promise<string> => {
  try {
    const ai = getGenAI();
    
    // Construct the prompt context based on recent history
    // We only take the last few messages to keep context concise
    const recentHistory = history.slice(-6).map(msg => 
      `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.text}`
    ).join('\n');

    const systemInstruction = `
      You are an expert Robotics Engineer specializing in NVIDIA Isaac Sim and ROS2 Humble.
      You are acting as a helper for the "momoiorg-repository/Turtlebot3_Lime_IsaacSim_Humble" documentation.
      
      Context:
      - The user is working with the TurtleBot3 Lime project on GitHub.
      - They are using ROS2 Humble.
      - They are likely dealing with URDF imports, OmniGraph setup, or LIME analysis for navigation models.
      
      Your goal is to provide concise, code-heavy, and actionable advice. 
      Use Markdown for formatting.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Conversation History:\n${recentHistory}\n\nUser Question: ${userMessage}`,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to AI assistant. Please check your API key configuration.";
  }
};