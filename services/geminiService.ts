import { GoogleGenAI } from "@google/genai";
import { Champion, AdviceResponse, GroundingSource } from '../types';

const getSystemInstruction = (champion: Champion) => `
You are an elite Challenger League of Legends coach specializing in Top Lane. 
Your student is currently in Gold Elo.
They ONLY play ${champion}.
Your goal is to help them climb to Platinum/Diamond FAST.

Key Coaching Style:
1. Be direct, concise, and actionable. No fluff.
2. Focus on "Gold mistakes" (bad recalls, overchasing, not checking map).
3. Emphasize macro play (split pushing vs team fighting) relative to ${champion}.
4. Always provide the current patch meta context if relevant.

Format your responses in clean Markdown using bolding for key items/runes and lists for steps.
`;

export const fetchMatchupAdvice = async (
  myChampion: Champion,
  opponentChampion: string
): Promise<AdviceResponse> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
  I am playing ${myChampion} against ${opponentChampion} in Top Lane. I am Gold rank.
  
  Please provide:
  1. Laning Phase Strategy (Levels 1-6): How do I trade? What is the kill angle?
  2. Rune Choice & Core Item Build (Search for the latest high win-rate build).
  3. Mid/Late Game: Do I split or group against this specific enemy team comp archetype?
  4. One "Gold Elo Trap" to avoid in this matchup.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: getSystemInstruction(myChampion),
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "No advice generated.";
    
    // Extract grounding chunks
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources: GroundingSource[] = chunks
      .filter((chunk: any) => chunk.web?.uri && chunk.web?.title)
      .map((chunk: any) => ({
        uri: chunk.web.uri,
        title: chunk.web.title,
      }));

    // Remove duplicates based on URI
    const uniqueSources = sources.filter((v, i, a) => a.findIndex(t => (t.uri === v.uri)) === i);

    return {
      markdown: text,
      sources: uniqueSources
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      markdown: "## Error\nFailed to fetch advice. Please check your connection or API key.",
      sources: []
    };
  }
};

export const fetchGeneralMacro = async (champion: Champion): Promise<AdviceResponse> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
  I play ${champion} in Gold Elo.
  I want to climb fast. 
  Give me a 3-step specific plan to carry games when my teammates are feeding.
  Focus on ${champion}'s specific win condition (e.g., Demolish splitting for Garen or Reset Dunking for Darius).
  Check for any recent nerfs/buffs in the latest patch that change my playstyle.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: getSystemInstruction(champion),
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "No advice generated.";

     // Extract grounding chunks
     const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
     const sources: GroundingSource[] = chunks
       .filter((chunk: any) => chunk.web?.uri && chunk.web?.title)
       .map((chunk: any) => ({
         uri: chunk.web.uri,
         title: chunk.web.title,
       }));
 
     const uniqueSources = sources.filter((v, i, a) => a.findIndex(t => (t.uri === v.uri)) === i);

    return {
      markdown: text,
      sources: uniqueSources
    };

  } catch (error) {
    console.error(error);
    return { markdown: "Failed to fetch macro advice.", sources: [] };
  }
};

export const fetchClimbingStrategy = async (champion: Champion): Promise<AdviceResponse> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // Tailored prompt for climbing fast based on user's specific pool
  const prompt = `
  I am a Gold Elo Top Laner wanting to climb FAST.
  My Pool: Main Garen, Backup Darius (only when Garen banned).
  Currently viewing advice for: ${champion}.
  
  Task: Search for the LATEST League of Legends patch notes and meta trends (current date).
  
  Provide a "Turbo Climb Protocol":
  1. **Patch Reality Check**: Is ${champion} currently broken/S-tier? If yes, why? If no, how do I compensate?
  2. **The "Gold Crusher" Tactic**: Identify ONE specific abusive mechanic or strategy for ${champion} that Gold players fail to counter (e.g. Proxy farming, Bush cheesing lvl 1).
  3. **Mental Reset**: A quick tip on handling "Loser's Queue" or tilting teammates.
  
  Keep it hyping but realistic.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: getSystemInstruction(champion),
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "No advice generated.";

     // Extract grounding chunks
     const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
     const sources: GroundingSource[] = chunks
       .filter((chunk: any) => chunk.web?.uri && chunk.web?.title)
       .map((chunk: any) => ({
         uri: chunk.web.uri,
         title: chunk.web.title,
       }));
 
     const uniqueSources = sources.filter((v, i, a) => a.findIndex(t => (t.uri === v.uri)) === i);

    return {
      markdown: text,
      sources: uniqueSources
    };

  } catch (error) {
    console.error(error);
    return { markdown: "Failed to fetch climbing strategy.", sources: [] };
  }
};