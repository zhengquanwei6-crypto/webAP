import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Message } from '../types';
import { Send, Terminal, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { format } from 'date-fns';

interface Props {
  messages: Message[];
  onSendMessage: (content: string) => void;
  isTyping?: boolean;
}

export const ChatInterface: React.FC<Props> = ({ messages, onSendMessage, isTyping }) => {
  const [input, setInput] = React.useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSendMessage(input);
    setInput('');
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0a0f] border border-white/5 shadow-2xl">
      {/* Header */}
      <div className="px-6 py-4 border-b border-white/5 bg-black/40 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Terminal size={14} className="text-cyan-400" />
          <h3 className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">神经链路 ::: 已加密</h3>
        </div>
        <div className="flex items-center gap-2">
           <span className="text-[9px] font-mono text-emerald-400/60 uppercase tracking-widest">连接稳定</span>
           <div className="w-1 h-1 rounded-full bg-emerald-400" />
        </div>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide bg-[linear-gradient(rgba(34,211,238,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"
      >
        <AnimatePresence initial={false}>
          {messages.length === 0 && (
              <div className="h-full flex items-center justify-center text-white/10 text-center px-10">
                  <p className="text-xs uppercase font-mono tracking-[0.3em]">等待初始接触...</p>
              </div>
          )}
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: msg.role === 'user' ? 10 : -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={cn(
                  "max-w-[85%] group relative text-sm tracking-wide leading-relaxed",
                  msg.role === 'system' 
                    ? 'bg-black/40 text-slate-500 italic text-[10px] w-full py-1.5 px-4 rounded border border-white/5 uppercase tracking-widest font-mono'
                    : msg.role === 'user'
                      ? 'bg-cyan-500/10 text-cyan-200 border border-cyan-500/20 rounded-2xl rounded-tr-none px-4 py-3 shadow-[0_0_15px_rgba(6,182,212,0.05)]'
                      : 'bg-white/5 text-slate-300 border border-white/10 rounded-2xl rounded-tl-none px-4 py-3 shadow-lg'
              )}>
                {msg.role === 'system' ? (
                  <div className="flex items-center gap-2">
                    <span className="w-1 h-1 bg-slate-600 rounded-full" />
                    <span>{msg.content}</span>
                  </div>
                ) : (
                  <>
                    <div className="prose prose-invert prose-xs max-w-none">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          ))}
          {isTyping && (
             <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="bg-white/5 border border-white/5 rounded-2xl rounded-tl-none px-4 py-3 flex items-center gap-3">
                    <div className="flex gap-1">
                        <div className="w-1.5 h-1.5 bg-cyan-400/40 rounded-full animate-bounce [animation-delay:-0.3s]" />
                        <div className="w-1.5 h-1.5 bg-cyan-400/60 rounded-full animate-bounce [animation-delay:-0.15s]" />
                        <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" />
                    </div>
                </div>
              </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-4 bg-black/40 border-t border-white/5">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isTyping}
                placeholder="发送指令至实体..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-cyan-500/30 transition-all font-mono"
            />
          </div>
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="px-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl transition-all disabled:opacity-0 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
          >
            <Send size={14} />
          </button>
        </div>
      </form>
    </div>
  );
};
