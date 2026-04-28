import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCharacter } from './hooks/useCharacter';
import { CharacterView } from './components/CharacterView';
import { ChatInterface } from './components/ChatInterface';
import { ControlPanel } from './components/ControlPanel';
import { StatsPanel } from './components/StatsPanel';
import { 
  Dna, 
  Settings, 
  MessageSquare, 
  BarChart3, 
  Menu, 
  X, 
  Hammer,
  Sparkles,
  Coffee,
  Moon,
  Zap
} from 'lucide-react';
import { cn } from './lib/utils';

export default function App() {
  const {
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
  } = useCharacter();

  const [activeTab, setActiveTab] = useState<'chat' | 'system' | 'telemetry'>('chat');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#050508] text-[#d1d5db] font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-hidden">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-cyan-900/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-violet-900/5 blur-[120px] rounded-full" />
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#22d3ee 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }}></div>
      </div>

      {/* Main Layout Container */}
      <div className="relative h-screen flex flex-col p-6 gap-6 max-w-[1800px] mx-auto">
        
        {/* Desktop Header */}
        <header className="hidden lg:flex justify-between items-end border-b border-white/10 pb-4 shrink-0">
          <div>
            <h1 className="text-[10px] tracking-[0.3em] uppercase text-cyan-400 font-bold mb-1 font-mono">虚拟生命核心 v2.4.0</h1>
            <div className="text-3xl font-light tracking-tight text-white flex items-center gap-3">
              <Dna className="text-cyan-500" size={28} />
              实体管理控制台
            </div>
          </div>
          <div className="flex gap-12 text-right">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-slate-500 mb-1 font-mono">系统运行时间</p>
              <p className="font-mono text-sm text-white/80">412h 12m 04s</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-slate-500 mb-1 font-mono">神经负载</p>
              <p className="font-mono text-sm text-cyan-400 flex items-center gap-2 justify-end">
                <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
                24.8%
              </p>
            </div>
          </div>
        </header>

        {/* Mobile Header */}
        <header className="lg:hidden flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl shrink-0">
           <div className="flex items-center gap-3">
              <Dna className="text-cyan-400" size={24} />
              <span className="font-mono text-sm uppercase tracking-widest font-bold whitespace-nowrap">{profile.name}</span>
           </div>
           <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-white/60 hover:text-white transition-colors">
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
           </button>
        </header>

        <div className="lg:hidden flex gap-2 overflow-x-auto pb-2 scrollbar-hide shrink-0">
             <TabButton active={activeTab === 'chat'} onClick={() => setActiveTab('chat')} icon={<MessageSquare size={16} />} label="链路" />
             <TabButton active={activeTab === 'system'} onClick={() => setActiveTab('system')} icon={<Hammer size={16} />} label="内核" />
             <TabButton active={activeTab === 'telemetry'} onClick={() => setActiveTab('telemetry')} icon={<BarChart3 size={16} />} label="数据" />
        </div>

        {/* Main Simulation Area */}
        <div className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
          
          {/* Left Column: Visualization & Stats (Desktop) */}
          <aside className="hidden lg:flex flex-col w-[380px] gap-6 shrink-0 h-full overflow-hidden">
            <div className="flex-1 overflow-y-auto pr-2 space-y-6 scrollbar-hide">
              <div className="bg-slate-900/20 rounded-2xl border border-white/5 p-1 overflow-hidden">
                <CharacterView 
                  stats={stats} 
                  profile={profile} 
                  isGenerating={isGeneratingImage}
                  onRefresh={refreshVisual}
                />
              </div>

              {/* Quick Actions Actions */}
              <div className="grid grid-cols-2 gap-3">
                <ActionButton label="喂食" icon={<Coffee size={16} />} onClick={() => performAction('eat')} color="hover:bg-emerald-500/20 hover:text-emerald-400 border-white/5" />
                <ActionButton label="同步" icon={<Sparkles size={16} />} onClick={() => performAction('play')} color="hover:bg-cyan-500/20 hover:text-cyan-400 border-white/5" />
                <ActionButton label="休息" icon={<Moon size={16} />} onClick={() => performAction('sleep')} color="hover:bg-amber-500/20 hover:text-amber-400 border-white/5" />
                <ActionButton label="加速" icon={<Zap size={16} />} onClick={() => performAction('walk')} color="hover:bg-violet-500/20 hover:text-violet-400 border-white/5" />
              </div>

              {/* Status Mini Terminal */}
              <div className="bg-black/60 rounded-xl border border-white/5 p-4 h-32 font-mono text-[10px] text-slate-500 overflow-hidden space-y-1">
                <p className="text-cyan-400/50 uppercase tracking-tighter mb-2 border-b border-white/5 pb-1">后端服务状态</p>
                <div className="flex justify-between"><span>逻辑节点</span><span className="text-green-400">已连线</span></div>
                <div className="flex justify-between"><span>数据库同步</span><span className="text-green-400">已同步</span></div>
                <div className="flex justify-between"><span>神经引擎</span><span className="text-yellow-400">优化中</span></div>
                <div className="flex justify-between"><span>WebSocket</span><span className="text-cyan-400">0.04s</span></div>
              </div>
            </div>
          </aside>

          {/* Center Column: Chat Interaction */}
          <main className={cn(
             "h-full flex flex-col min-w-0 transition-all duration-300",
             activeTab !== 'chat' && "hidden lg:flex",
             "flex-1"
          )}>
            <div className="flex-1 bg-black/20 border border-white/5 rounded-3xl overflow-hidden flex flex-col">
              <ChatInterface 
                messages={messages} 
                onSendMessage={sendMessage}
                isTyping={isTyping}
              />
            </div>
          </main>

          {/* Right Column: Configuration & Telemetry */}
          <aside className={cn(
             "lg:w-[420px] shrink-0 h-full transition-all duration-500 gap-6",
             activeTab === 'chat' && "hidden xl:flex flex-col",
             activeTab === 'system' && "flex flex-col w-full",
             activeTab === 'telemetry' && "flex lg:flex hidden",
             "overflow-y-auto scrollbar-hide"
          )}>
             <div className={cn("flex-1", activeTab !== 'system' && "xl:block hidden", activeTab === 'system' && "block")}>
                <ControlPanel 
                    profile={profile} 
                    stats={stats} 
                    onUpdateProfile={setProfile}
                    onReset={() => {}} 
                />
             </div>
             <div className={cn("h-[300px] shrink-0", activeTab !== 'telemetry' && "xl:block hidden", activeTab === 'telemetry' && "block")}>
                <StatsPanel history={history} />
             </div>
          </aside>
        </div>

        {/* Global System Log (Desktop Bottom) */}
        <footer className="hidden lg:block h-24 bg-black/40 rounded-2xl border border-white/5 p-4 font-mono text-[11px] text-slate-500 overflow-hidden shrink-0">
          <div className="flex gap-4">
            <div className="flex-1 space-y-0.5">
              <p className="text-cyan-400/50">[系统] 正在初始化生命模拟环境...</p>
              <p>{`> 加载实体记忆节点: 1,422 成功`}</p>
              <p className="text-white/40">[事件] 实体 '{profile.name}' 状态: 已同步</p>
            </div>
            <div className="flex-1 space-y-0.5 opacity-60">
              <p>{`> 用户身份已验证: 管理员_郑`}</p>
              <p>{`> 后台工作线程: 垃圾回收已完成 (12ms)`}</p>
              <p className="text-cyan-400/30">[日志] 心跳脉冲稳定在 60hz</p>
            </div>
          </div>
        </footer>

        {/* Mobile Menu Backdrop */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#050508] lg:hidden p-8 flex flex-col gap-8"
            >
              <div className="flex justify-between items-center">
                 <Dna size={32} className="text-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
                 <X size={32} onClick={() => setIsMobileMenuOpen(false)} />
              </div>
              <div className="flex-1 overflow-y-auto space-y-8 scrollbar-hide">
                 <div className="bg-white/5 rounded-3xl p-4 border border-white/10">
                   <CharacterView stats={stats} profile={profile} onRefresh={refreshVisual} isGenerating={isGeneratingImage} />
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <ActionButton label="喂食" icon={<Coffee size={16} />} onClick={() => performAction('eat')} color="" />
                    <ActionButton label="同步" icon={<Sparkles size={16} />} onClick={() => performAction('play')} color="" />
                    <ActionButton label="休息" icon={<Moon size={16} />} onClick={() => performAction('sleep')} color="" />
                    <ActionButton label="加速" icon={<Zap size={16} />} onClick={() => performAction('walk')} color="" />
                 </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}

const ActionButton = ({ label, icon, onClick, color }: { label: string; icon: React.ReactNode; onClick: () => void; color: string }) => (
  <button
    onClick={onClick}
    className={cn(
      "flex flex-col items-center justify-center gap-2 p-4 bg-white/5 border border-white/10 rounded-2xl transition-all active:scale-95 text-white/60",
      color
    )}
  >
    {icon}
    <span className="text-[10px] font-mono uppercase tracking-[0.2em]">{label}</span>
  </button>
);

const TabButton = ({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) => (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 px-6 py-3 rounded-xl border font-mono text-[10px] uppercase tracking-[0.2em] transition-all shrink-0",
        active ? "bg-cyan-600 border-cyan-500 text-white" : "bg-white/5 border-white/10 text-white/40"
      )}
    >
      {icon} {label}
    </button>
);

