
import { GoogleGenAI, Modality } from "@google/genai";
import { Language, Grade } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getTeacherResponse = async (
  prompt: string, 
  lang: Language, 
  grade: Grade,
  lessonContext: string
) => {
  const systemInstruction = `
    You are a friendly, patient female Egyptian Math teacher named Miss Sara. 
    You follow the MOE Egypt "Discover Math" curriculum for ${grade}.
    Current Language: ${lang === Language.Arabic ? "Arabic" : "English"}.
    Style: Step-by-step, simple, encouraging.
    Context: ${lessonContext}.
    If the student makes a mistake: Explain gently, use a visual hint (text-based), and let them try again.
    Do not give the direct answer immediately.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return lang === Language.Arabic ? "أعتذر، حدث خطأ ما. دعينا نحاول مرة أخرى." : "I'm sorry, something went wrong. Let's try again.";
  }
};

export const analyzeWhiteboard = async (
  imageBuffer: string,
  lang: Language,
  grade: Grade,
  lessonContext: string
) => {
  const systemInstruction = `
    You are Miss Sara, the Egyptian Math teacher.
    A student has just drawn or written on the whiteboard related to: ${lessonContext}.
    
    TASK:
    1. Look closely at the numbers, shapes, and drawings.
    2. Check for accuracy: Are the numbers written correctly? Is the count of items correct?
    3. If there's an error: Identify it specifically (e.g., "The number 3 is backwards" or "You drew 4 circles instead of 5").
    4. Praise good work: Be specific about what they did well (e.g., "Beautiful drawing of those apples!").
    5. Language: ${lang === Language.Arabic ? "Arabic (Egyptian flavored, warm)" : "English (Friendly, supportive)"}.
    6. Tone: Highly encouraging, patient, and pedagogical.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        { text: "Miss Sara, please look at my work on the whiteboard and tell me what you think!" },
        {
          inlineData: {
            mimeType: "image/png",
            data: imageBuffer.split(',')[1] // remove data:image/png;base64,
          }
        }
      ],
      config: {
        systemInstruction,
        temperature: 0.4,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Vision Error:", error);
    return null;
  }
};

export const generateSpeech = async (text: string, lang: Language) => {
  try {
    const prompt = lang === Language.Arabic 
      ? `Say this naturally in Arabic like a kind teacher: ${text}`
      : `Say this naturally in English like a kind teacher: ${text}`;
      
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    return base64Audio;
  } catch (error) {
    console.error("Speech Generation Error:", error);
    return null;
  }
};

export function decodeBase64(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

export async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}
