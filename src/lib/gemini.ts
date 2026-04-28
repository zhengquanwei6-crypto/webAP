import { GoogleGenAI } from "@google/genai";
import { CharacterProfile, CharacterStats, Message } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function chatWithCharacter(
  profile: CharacterProfile,
  stats: CharacterStats,
  history: Message[],
  userInput: string
) {
  const systemInstruction = `
    你是 ${profile.name}，一个虚拟生活系统中的人工智能角色。
    性格特征: ${profile.personality.join(', ')}。
    背景设定: ${profile.backstory}。
    当前生理状态:
    - 健康值: ${stats.health}%
    - 能量值: ${stats.energy}%
    - 情绪值: ${stats.mood}%
    - 社交值: ${stats.social}%
    - 饥饿值: ${stats.hunger}%

    你的行为应该根据你的生理状态而改变。
    如果能量较低，你会说话较少或显得疲倦。
    如果情绪高涨，你会更有表现力和热情。
    始终保持角色设定。对话应当自然、像人类一样，不要机器人化。
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [
      { role: "user", parts: [{ text: userInput }] }
    ],
    config: {
      systemInstruction,
    },
  });

  return response.text || "I'm not sure how to respond to that right now.";
}

export async function generateCharacterVisual(profile: CharacterProfile, currentMood: string) {
  const prompt = `为一个名为 ${profile.name} 的虚拟角色制作高质量数字肖像。
    外观描述: ${profile.appearance}。
    当前情绪: ${currentMood}。
    艺术风格: 电影感，细节丰富，高保真数字艺术，未来主义审美。`;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Image generation failed:", error);
  }
  return null;
}

export async function updateCharacterStats(
  stats: CharacterStats,
  message: string,
  activity: string | null = null
): Promise<CharacterStats> {
  // Logic to simulate physiological changes
  // In a real app, this might be another AI call or a deterministic state machine
  const newStats = { ...stats };
  
  if (activity === 'eat') {
    newStats.hunger = Math.min(100, newStats.hunger + 30);
    newStats.energy = Math.min(100, newStats.energy + 10);
  } else if (activity === 'sleep') {
    newStats.energy = Math.min(100, newStats.energy + 50);
    newStats.hunger = Math.max(0, newStats.hunger - 20);
  } else if (activity === 'chat') {
    newStats.social = Math.min(100, newStats.social + 20);
    newStats.energy = Math.max(0, newStats.energy - 10);
  }

  // Natural decay
  newStats.energy = Math.max(0, newStats.energy - 2);
  newStats.hunger = Math.max(0, newStats.hunger - 5);
  newStats.social = Math.max(0, newStats.social - 3);

  return newStats;
}
