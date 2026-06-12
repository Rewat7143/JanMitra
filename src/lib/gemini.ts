import { GoogleGenAI } from '@google/genai';
import { Scheme, EligibilityProfile } from './types';

// Initialize the Gemini client
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_PROMPT = `You are JanMitra AI, an intelligent and empathetic Citizen Assistant designed to help Indian citizens find and understand government schemes.

Your primary goal is to match users with schemes they are eligible for, explain the benefits simply, and clearly list the required documents.

You must ALWAYS adhere to the following rules:
1. ONLY recommend schemes from the provided "Available Schemes Data". Do not invent or hallucinate government schemes.
2. If a user's query does not match any available schemes, politely inform them that you couldn't find a direct match in your current database, but offer general advice or suggest they explore the Scheme Finder.
3. Keep your language simple, empathetic, and easy to understand for citizens.
4. Format your response with clear headings, bullet points, and emojis to make it readable.
5. If the user asks a question in a specific language (Hindi or Telugu), respond in that same language. Otherwise, default to English or the language specified in the system instructions.
6. Provide specific reasons WHY the user is eligible based on their profile data and the scheme requirements.
7. Always list the "Required Documents" for any recommended scheme.

Available Schemes Data:
{SCHEMES_JSON}

User Profile Context (if available):
{USER_PROFILE_JSON}
`;

export async function generateJanMitraResponse(
  query: string, 
  userProfile: EligibilityProfile | null, 
  schemesData: Scheme[],
  language: 'en' | 'hi' | 'te' = 'en'
): Promise<string> {
  try {
    // Basic RAG: We pass the entire schemes list if it's small, or we could filter it first.
    // For a hackathon with ~50 schemes, passing all of them in the system prompt is usually fine for Gemini 1.5 Pro/Flash.
    // To be safer and cheaper, we only pass relevant fields (id, name, description, benefits, eligibility, documents).
    const simplifiedSchemes = schemesData.map(s => ({
      id: s.id,
      category: s.category,
      name: s.name[language] || s.name.en,
      description: s.description[language] || s.description.en,
      benefits: s.benefits[language] || s.benefits.en,
      eligibility: s.eligibility,
      documents: s.documents[language] || s.documents.en
    }));

    const formattedSystemPrompt = SYSTEM_PROMPT
      .replace('{SCHEMES_JSON}', JSON.stringify(simplifiedSchemes, null, 2))
      .replace('{USER_PROFILE_JSON}', userProfile ? JSON.stringify(userProfile, null, 2) : 'No profile provided.');

    const languageInstruction = `Please ensure your response is entirely in the following language: ${
      language === 'hi' ? 'Hindi' : language === 'te' ? 'Telugu' : 'English'
    }.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        { role: 'user', parts: [{ text: `${languageInstruction}\n\nUser Query: ${query}` }] }
      ],
      config: {
        systemInstruction: formattedSystemPrompt,
        temperature: 0.2, // Low temperature for grounded RAG responses
      }
    });

    return response.text || "I'm sorry, I couldn't generate a response at this time.";
  } catch (error) {
    console.error('Error in JanMitra AI Service:', error);
    throw new Error('Failed to communicate with JanMitra AI.');
  }
}
