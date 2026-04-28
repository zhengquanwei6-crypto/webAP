import { useState, useEffect, useCallback } from 'react';
import { CharacterStats, Message, CharacterProfile, HistoryPoint } from '../types';
import { chatWithCharacter, generateCharacterVisual, updateCharacterStats } from '../lib/gemini';
import { format } from 'date-fns';

const INITIAL_STATS: CharacterStats = {
  health: 100,
  energy: 80,
  mood: 75,
  social: 60,
  hunger: 70,
};

const INITIAL_PROFILE: CharacterProfile = {
  name: "小雅 (Nova)",
  personality: ["好奇心强", "乐观", "科技导向"],
  backstory: "一个被创造出来探索人类情感与复杂数字交互的合成实体。她生活在超连接的中枢之中，喜欢学习艺术和哲学。",
  appearance: "闪烁的青绿色眼睛，带有数字微光的银白色长发，穿着一件流线型的虹彩科技服。身体周围漂浮着精细的全息图案。",
};

export function useCharacter() {
  const [stats, setStats] = useState<CharacterStats>(INITIAL_STATS);
  const [profile, setProfile] = useState<CharacterProfile>(INITIAL_PROFILE);
  const [messages, setMessages] = useState<Message[]>([]);
  const [history, setHistory] = useState<HistoryPoint[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  // Initialize or update character visual
  const refreshVisual = useCallback(async () => {
    setIsGeneratingImage(true);
    const moodStr = stats.mood > 70 ? "happy" : stats.mood > 40 ? "neutral" : "sad";
    const newAvatar = await generateCharacterVisual(profile, moodStr);
    if (newAvatar) {
      setProfile(prev => ({ ...prev, avatarUrl: newAvatar }));
    }
    setIsGeneratingImage(false);
  }, [stats.mood, profile]);

  // Periodic decay and history logging
  useEffect(() => {
    const timer = setInterval(() => {
      setStats(prev => {
        const updated = {
          ...prev,
          energy: Math.max(0, prev.energy - 0.5),
          hunger: Math.max(0, prev.hunger - 1),
          social: Math.max(0, prev.social - 0.5),
        };
        
        // Log history point
        setHistory(h => {
          const newPoint = {
            time: format(new Date(), 'HH:mm'),
            mood: updated.mood,
            energy: updated.energy,
          };
          return [...h.slice(-19), newPoint]; // Keep last 20 points
        });

        return updated;
      });
    }, 10000); // Every 10 seconds for demo purposes

    return () => clearInterval(timer);
  }, []);

  const sendMessage = async (content: string) => {
    const userMsg: Message = { role: 'user', content, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    try {
      const response = await chatWithCharacter(profile, stats, messages, content);
      const assistantMsg: Message = { role: 'assistant', content: response, timestamp: Date.now() };
      setMessages(prev => [...prev, assistantMsg]);
      
      const newStats = await updateCharacterStats(stats, response, 'chat');
      setStats(newStats);
    } catch (error) {
      console.error("Chat error:", error);
    } finally {
      setIsTyping(false);
    }
  };

  const performAction = async (action: 'eat' | 'sleep' | 'walk' | 'play') => {
    const actionMap: Record<string, string> = {
        eat: "这是给你的能量补给。",
        sleep: "晚安，小雅。",
        walk: "我们去虚拟世界散散步吧。",
        play: "来玩会儿数字游戏吧！"
    };

    const userMsg: Message = { role: 'system', content: actionMap[action], timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    
    const newStats = await updateCharacterStats(stats, "", action === 'walk' ? 'play' : action);
    setStats(newStats);

    // After action, character might want to say something
    setIsTyping(true);
    const response = await chatWithCharacter(profile, newStats, messages, `[动作已执行: ${action}]`);
    const assistantMsg: Message = { role: 'assistant', content: response, timestamp: Date.now() };
    setMessages(prev => [...prev, assistantMsg]);
    setIsTyping(false);
  };

  return {
    stats,
    profile,
    messages,
    history,
    isTyping,
    isGeneratingImage,
    sendMessage,
    performAction,
    refreshVisual,
    setProfile,
    setStats
  };
}
