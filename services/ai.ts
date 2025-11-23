import { GoogleGenAI } from "@google/genai";
import { ProfileAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDeveloperPersona = async (data: ProfileAnalysis, focus: string = 'Overview'): Promise<string> => {
  try {
    const { user, topLanguages, totalStars, repos } = data;

    // Summarize repos for the prompt to save tokens and avoid clutter
    const topRepos = repos
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 5)
      .map(r => `${r.name} (${r.language || 'No lang'}, ${r.stargazers_count} stars): ${r.description || 'No desc'}`)
      .join('\n');

    // Focus-specific analysis instructions
    const focusInstructions = {
      'Overview': 'Provide a comprehensive overview covering all aspects: technical skills, coding style, project impact, and overall developer persona.',
      'Code Quality': 'Focus heavily on code quality indicators: repository structure, documentation practices, testing patterns, code organization, and maintainability. Analyze commit patterns, README quality, and project architecture.',
      'Activity': 'Emphasize development activity: commit frequency, contribution patterns, project timelines, collaboration habits, and engagement levels. Look at how active they are across different repositories.',
      'Recruitment': 'Tailor the analysis for recruiters: highlight relevant skills, experience level, specialization areas, team fit potential, and professional growth trajectory. Focus on what makes them a good hire.'
    };

    const focusGuidance = focusInstructions[focus as keyof typeof focusInstructions] || focusInstructions['Overview'];

    const prompt = `
      Analyze this GitHub profile and generate a sarcastic, witty developer persona summary in HINGLISH (mix of Hindi and English) (max 300 words).
      
      **Analysis Focus: ${focus}**
      ${focusGuidance}
      
      **Developer Data:**
      - Name: ${user.name || user.login}
      - Bio: ${user.bio || 'N/A'}
      - Location: ${user.location || 'N/A'}
      - Primary Languages: ${topLanguages.map(l => l.name).join(', ')}
      - Total Stars: ${totalStars}
      - Public Repos: ${user.public_repos}
      - Account Created: ${user.created_at}
      
      **Top Repositories:**
      ${topRepos}

      **Instructions:**
      1. **Language:** Write ENTIRELY in HINGLISH - mix Hindi words/phrases naturally with English (e.g., "Yeh developer toh", "kya baat hai", "waah", "yaar", "mast", "bhai", etc.)
      2. **NO HEADINGS:** Do NOT include any section headings, titles, or labels like "Sarcastic, Witty Developer Persona Summary" or "Recruitment Analysis". Start directly with the content.
      3. **Focus Area:** Based on the selected focus (${focus}), tailor your analysis accordingly. ${focusGuidance}
      4. **The Hook:** Start with a sarcastic, catchy one-sentence summary of their "vibe" in Hinglish (e.g., "Yeh toh Full-Stack Architect hai bhai", "Open Source ka chhota bhai").
      5. **Strengths:** Identify their technical focus areas with sarcastic commentary (e.g., "React mein toh pro lagte hain, backend dekhna padega").
      6. **Style:** Infer their coding style with witty, sarcastic remarks (e.g., "Frontend pe focus hai, backend kaun banayega?") also dont use emojis.
      7. **Growth:** Comment on their impact with playful sarcasm (e.g., "Stars toh theek hai, lekin forks kahan hai?").
      8. **Tone:** Sarcastic, witty, playful, and humorous. Use Hinglish throughout. Use Markdown formatting.
      9. **Examples of Hinglish phrases to use:** "Yeh toh", "kya baat hai", "waah", "yaar", "mast", "bhai", "arre", "dekho", "lagta hai", "hoga", "hain", "ka", "ki", "ko", etc.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Disable thinking for faster text generation
      }
    });

    return response.text || "Could not generate analysis.";
  } catch (error) {
    console.error("AI Generation Error:", error);
    return "Unable to generate AI insights at this time. Please check your API configuration.";
  }
};
