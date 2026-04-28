import React from 'react';
import { HistoryPoint } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, Zap } from 'lucide-react';

interface Props {
  history: HistoryPoint[];
}

export const StatsPanel: React.FC<Props> = ({ history }) => {
  return (
    <div className="bg-[#0a0a0f] border border-white/5 rounded-3xl p-6 h-full flex flex-col gap-6 shadow-2xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Activity size={16} className="text-emerald-400" />
          <h3 className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">神经遥测</h3>
        </div>
        <div className="hidden sm:flex gap-2">
            <div className="flex items-center gap-1.5 bg-cyan-500/5 px-2.5 py-1 rounded-full border border-cyan-500/10">
                <div className="w-1 h-1 rounded-full bg-cyan-400" />
                <span className="text-[8px] font-mono text-cyan-400/60 uppercase tracking-widest">情绪</span>
            </div>
            <div className="flex items-center gap-1.5 bg-amber-500/5 px-2.5 py-1 rounded-full border border-amber-500/10">
                <div className="w-1 h-1 rounded-full bg-amber-400" />
                <span className="text-[8px] font-mono text-amber-400/60 uppercase tracking-widest">能量</span>
            </div>
        </div>
      </div>

      <div className="flex-1 min-h-[140px]">
        {history.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={history}>
              <defs>
                <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
              <XAxis 
                dataKey="time" 
                stroke="rgba(255,255,255,0.1)" 
                fontSize={8} 
                tickLine={false} 
                axisLine={false}
                hide={history.length < 5}
              />
              <YAxis 
                hide 
                domain={[0, 100]} 
              />
              <Tooltip 
                contentStyle={{ 
                    backgroundColor: 'rgba(5, 5, 8, 0.95)', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px',
                    fontSize: '9px',
                    fontFamily: 'monospace',
                    boxShadow: '0 10px 20px rgba(0,0,0,0.5)'
                }}
                itemStyle={{ color: '#fff', padding: '2px 0' }}
              />
              <Area 
                type="monotone" 
                dataKey="mood" 
                stroke="#22d3ee" 
                fillOpacity={1} 
                fill="url(#colorMood)" 
                strokeWidth={1.5}
                isAnimationActive={false}
              />
              <Area 
                type="monotone" 
                dataKey="energy" 
                stroke="#f59e0b" 
                fillOpacity={1} 
                fill="url(#colorEnergy)" 
                strokeWidth={1.5}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-white/5 gap-3">
             <Zap size={32} />
             <p className="text-[9px] font-mono uppercase tracking-[0.3em]">同步数据流...</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-white/5 border border-white/5 rounded-xl">
              <p className="text-[8px] uppercase font-mono text-slate-600 mb-1 tracking-widest">处理效率</p>
              <p className="text-sm font-mono text-emerald-400/80">98.2%</p>
          </div>
          <div className="p-3 bg-white/5 border border-white/5 rounded-xl">
              <p className="text-[8px] uppercase font-mono text-slate-600 mb-1 tracking-widest">同步速率</p>
              <p className="text-sm font-mono text-cyan-400/80">1.2ms</p>
          </div>
      </div>
    </div>
  );
};
