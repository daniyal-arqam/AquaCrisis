import React, { useState, useRef, useEffect } from 'react';
import { AiChatMessage } from '../types';
import { Sparkles, Send, X, Bot, User, Droplet, RefreshCw, AlertCircle } from 'lucide-react';

interface AiWaterAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AiWaterAssistantModal: React.FC<AiWaterAssistantModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<AiChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: 'As-salamu alaykum! I am your Aqua Crisis AI Specialist. How can I assist you today with information about Pakistan’s clean drinking water crisis, solar RO filtration, or community pledges?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputQuery.trim() || loading) return;

    const userText = inputQuery.trim();
    setInputQuery('');

    const userMsg: AiChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText }),
      });

      const data = await res.json();
      const assistantText = data.reply || 'Thank you for connecting with the Aqua Crisis initiative.';

      const assistantMsg: AiChatMessage = {
        id: `ast-${Date.now()}`,
        sender: 'assistant',
        text: assistantText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      const errorMsg: AiChatMessage = {
        id: `ast-${Date.now()}`,
        sender: 'assistant',
        text: 'Over 29 million Pakistanis lack safe drinking water due to high salinity and arsenic. Community solar RO plants reduce child sickness by 88%. Ask me about specific provinces or technical specs!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const samplePrompts = [
    'Why is arsenic common in Sindh groundwater?',
    'How does a solar RO filtration plant work off-grid?',
    'What is the cost to supply clean water to 1 village?',
    'Which diseases are caused by drinking unsafe water?',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end p-0 sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="w-full sm:max-w-md h-full sm:h-[620px] bg-[#080f1a] border border-cyan-500/40 sm:rounded-3xl shadow-2xl flex flex-col justify-between overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 border-b border-cyan-500/30 p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-400">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm flex items-center gap-1.5 font-[#Space_Grotesk]">
                <span>Aqua Crisis AI Specialist</span>
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              </h3>
              <p className="text-[10px] text-cyan-300 font-medium">Powered by Gemini AI</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-white/5 hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 ${
                  msg.sender === 'user' ? 'bg-cyan-500 text-black font-bold' : 'bg-cyan-950 text-cyan-400 border border-cyan-500/30'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Droplet className="w-4 h-4 fill-cyan-400/20" />}
              </div>

              <div
                className={`max-w-[80%] rounded-2xl p-3.5 text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-cyan-500 text-slate-950 font-medium rounded-tr-none'
                    : 'bg-slate-900 border border-cyan-500/20 text-slate-200 rounded-tl-none'
                }`}
              >
                <p>{msg.text}</p>
                <span className="block text-[9px] opacity-60 text-right mt-1 font-mono">
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-cyan-400 p-2 bg-cyan-950/40 rounded-xl border border-cyan-500/20 w-max">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Consulting research data...</span>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Quick Prompts */}
        <div className="p-3 bg-[#050b14] border-t border-white/5 flex gap-2 overflow-x-auto scrollbar-none">
          {samplePrompts.map((prompt) => (
            <button
              key={prompt}
              onClick={() => {
                setInputQuery(prompt);
              }}
              className="px-2.5 py-1 rounded-lg bg-slate-900 border border-cyan-500/20 text-[11px] text-cyan-300 hover:border-cyan-400 whitespace-nowrap shrink-0"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSendMessage} className="p-3 bg-slate-900 border-t border-cyan-500/30 flex items-center gap-2">
          <input
            type="text"
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            placeholder="Ask about water safety, solar RO, or stats..."
            className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#050b14] border border-cyan-500/20 text-white text-xs focus:outline-none focus:border-cyan-400"
          />
          <button
            type="submit"
            disabled={loading || !inputQuery.trim()}
            className="p-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold disabled:opacity-50 transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
