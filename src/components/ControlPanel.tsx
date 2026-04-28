import React from 'react';
import { CharacterProfile, CharacterStats } from '../types';
import { Settings, Save, RotateCcw, Cpu, ShieldCheck } from 'lucide-react';

interface Props {
  profile: CharacterProfile;
  stats: CharacterStats;
  onUpdateProfile: (p: CharacterProfile) => void;
  onReset: () => void;
}

export const ControlPanel: React.FC<Props> = ({ profile, stats, onUpdateProfile, onReset }) => {
  const [localProfile, setLocalProfile] = React.useState(profile);

  const handleSave = () => {
    onUpdateProfile(localProfile);
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0a0f] border border-white/5 rounded-3xl overflow-hidden shadow-2xl">
      <div className="px-6 py-4 border-b border-white/5 bg-black/40 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Cpu size={16} className="text-amber-400" />
          <h3 className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">内核配置中心</h3>
        </div>
      </div>

      <div className="p-6 space-y-6 overflow-y-auto flex-1 scrollbar-hide">
        {/* Profile Section */}
        <section className="space-y-4">
          <div className="space-y-4">
            <div className="group">
              <div className="text-[9px] text-slate-500 uppercase mb-1 font-mono tracking-widest px-1">实体标识符</div>
              <input 
                value={localProfile.name}
                onChange={e => setLocalProfile({...localProfile, name: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500/30 transition-all font-mono"
              />
            </div>
            <div>
                 <div className="text-[9px] text-slate-500 uppercase mb-1 font-mono tracking-widest px-1">神经背景设定</div>
                <textarea 
                    rows={4}
                    value={localProfile.backstory}
                    onChange={e => setLocalProfile({...localProfile, backstory: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white/80 focus:outline-none focus:ring-1 focus:ring-amber-500/30 resize-none font-light leading-relaxed"
                />
            </div>
            <div>
                 <div className="text-[9px] text-slate-500 uppercase mb-1 font-mono tracking-widest px-1">外观描述向量</div>
                <textarea 
                    rows={3}
                    value={localProfile.appearance}
                    onChange={e => setLocalProfile({...localProfile, appearance: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white/80 focus:outline-none focus:ring-1 focus:ring-amber-500/30 resize-none font-light leading-relaxed"
                />
            </div>
          </div>
        </section>

        {/* State Summary */}
        <section className="space-y-3">
          <div className="text-[9px] text-slate-500 uppercase font-mono tracking-widest px-1">节点遥测快照</div>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(stats).slice(0, 4).map(([k, v]) => (
                <div key={k} className="p-3 bg-white/5 rounded-xl border border-white/5 flex flex-col gap-1">
                    <span className="text-[9px] font-mono text-slate-600 uppercase tracking-tighter">{k}</span>
                    <span className="text-lg font-mono text-cyan-400/80 leading-none">{Math.round(v)}</span>
                </div>
            ))}
          </div>
        </section>

        <div className="pt-2 flex gap-2">
          <button 
            onClick={handleSave}
            className="flex-1 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 font-bold text-[10px] uppercase tracking-[0.2em] py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-amber-500/5 group"
          >
            <ShieldCheck size={14} className="group-hover:scale-110 transition-transform" /> 部署内核
          </button>
          <button 
            onClick={onReset}
            className="px-4 bg-white/5 hover:bg-red-500/10 text-white/40 hover:text-red-400 border border-white/10 hover:border-red-500/20 rounded-xl transition-all group"
          >
            <RotateCcw size={16} className="group-hover:rotate-180 transition-transform duration-500" />
          </button>
        </div>
      </div>
      
      <div className="p-4 border-t border-white/5 mt-auto bg-black/20">
        <p className="text-[9px] font-mono text-slate-600 italic text-center uppercase tracking-widest">高级协议已生效 ::: 请谨慎操作</p>
      </div>
    </div>
  );
};
