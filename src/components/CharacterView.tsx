import React from 'react';
import { motion } from 'motion/react';
import { CharacterStats, CharacterProfile } from '../types';
import { Heart, Battery, Smile, Users, Utensils, RefreshCw, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface Props {
  stats: CharacterStats;
  profile: CharacterProfile;
  isGenerating?: boolean;
  onRefresh?: () => void;
}

export const CharacterView: React.FC<Props> = ({ stats, profile, isGenerating, onRefresh }) => {
  return (
    <div className="flex flex-col gap-6 h-full p-4">
      {/* Avatar Container */}
      <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 to-black border border-white/5 group shadow-2xl">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#22d3ee 0.5px, transparent 0.5px)', backgroundSize: '15px 15px' }}></div>
        
        {profile.avatarUrl ? (
          <motion.img
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            src={profile.avatarUrl}
            alt={profile.name}
            className="w-full h-full object-cover mix-blend-screen opacity-90"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-cyan-400/20 gap-4">
            <div className="w-32 h-32 border-2 border-cyan-500/20 rounded-full flex items-center justify-center relative">
                <div className="w-24 h-24 bg-cyan-500/5 rounded-full blur-xl absolute"></div>
                <Users size={48} />
            </div>
            <span className="text-[10px] font-mono uppercase tracking-[0.3em]">无视觉数据</span>
          </div>
        )}
        
        {/* Dynamic Scanline Overlay */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-cyan-400/5 to-transparent h-[10%] w-full animate-scanline"></div>

        {/* Refresh Button */}
        <button
          onClick={onRefresh}
          disabled={isGenerating}
          className="absolute top-4 right-4 p-2.5 bg-black/60 hover:bg-black/80 backdrop-blur-md rounded-xl border border-white/10 transition-all opacity-0 group-hover:opacity-100 disabled:opacity-50 z-20"
        >
          {isGenerating ? (
            <Loader2 className="w-4 h-4 text-cyan-400 animate-spin" />
          ) : (
            <RefreshCw className="w-4 h-4 text-cyan-400" />
          )}
        </button>

        <div className="absolute bottom-4 left-4 z-10">
          <div className="text-[10px] font-mono text-cyan-400/80 uppercase tracking-widest bg-black/40 px-2 py-1 rounded backdrop-blur-sm border border-cyan-400/10">
            实体 ID: VC-8821-X
          </div>
        </div>
      </div>

      {/* Biometric State */}
      <div className="space-y-4">
        <h3 className="text-[10px] uppercase tracking-[0.25em] text-slate-500 font-bold border-l-2 border-cyan-500 pl-3">生命指标</h3>
        <div className="space-y-4 px-1">
          <StatBar label="能量指数" value={stats.energy} color="bg-green-400" shadow="shadow-[0_0_8px_#4ade80]" />
          <StatBar label="情绪稳定" value={stats.mood} color="bg-cyan-400" shadow="shadow-[0_0_8px_#22d3ee]" />
          <StatBar label="核心健康" value={stats.health} color="bg-blue-400" shadow="shadow-[0_0_8px_#60a5fa]" />
        </div>
      </div>

      {/* Traits */}
      <div className="space-y-3">
        <h3 className="text-[10px] uppercase tracking-[0.25em] text-slate-500 font-bold">神经网络特征</h3>
        <div className="flex flex-wrap gap-2">
            {profile.personality.map((trait, i) => (
                <span key={i} className="px-2 py-1 bg-cyan-400/5 text-cyan-400/80 text-[10px] rounded border border-cyan-400/10 font-mono tracking-wider">
                    {trait}
                </span>
            ))}
            <span className="px-2 py-1 bg-purple-400/5 text-purple-400/80 text-[10px] rounded border border-purple-400/10 font-mono">
                分析型
            </span>
        </div>
      </div>
    </div>
  );
};

const StatBar = ({ label, value, color, shadow }: { label: string; value: number; color: string; shadow: string }) => (
  <div className="space-y-1.5">
    <div className="flex justify-between text-[10px] font-mono tracking-widest uppercase text-white/60">
      <span>{label}</span>
      <span>{Math.round(value)}%</span>
    </div>
    <div className="h-[2px] bg-white/5 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        className={cn("h-full transition-all duration-1000", color, shadow)}
      />
    </div>
  </div>
);
