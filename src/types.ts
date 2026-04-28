export interface CharacterStats {
  health: number; // 0-100
  energy: number; // 0-100
  mood: number;   // 0-100
  social: number; // 0-100
  hunger: number; // 0-100
}

export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
}

export interface CharacterProfile {
  name: string;
  personality: string[];
  backstory: string;
  appearance: string;
  avatarUrl?: string;
}

export interface HistoryPoint {
  time: string;
  mood: number;
  energy: number;
}
