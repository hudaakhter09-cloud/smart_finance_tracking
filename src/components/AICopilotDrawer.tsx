import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  X,
  Send,
  User,
  Zap,
  CheckCircle,
  ArrowRight,
  Bot,
} from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

interface AICopilotDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AICopilotDrawer: React.FC<AICopilotDrawerProps> = ({ isOpen, onClose }) => {
  const {
    chatMessages,
    sendAiMessage,
    isAiLoading,
    executeAiAction,
    currencySymbol,
    totalIncome,
    totalExpenses,
    financialHealth,
  } = useFinance();

  const [input, setInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const samplePrompts = [
    'Where did I spend the most money this month?',
    'Add an expense of £45 for restaurant dinner',
    'How much can I safely deposit into savings?',
    'Set my Food budget to £450',
    'Give me 3 cat-wise tips to reduce subscription costs 🐾',
  ];

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isAiLoading) return;
    const msg = input;
    setInput('');
    await sendAiMessage(msg);
  };

  const handlePromptClick = async (promptText: string) => {
    if (isAiLoading) return;
    await sendAiMessage(promptText);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/80 backdrop-blur-sm flex justify-end">
      {/* Drawer Body - AURORA BOREALIS & TOM CAT THEME */}
      <div className="w-full max-w-lg bg-[#0f0c29] border-l border-teal-500/30 h-full flex flex-col shadow-2xl relative text-white">
        
        {/* Header - Shimmering Aurora Borealis Gradient Banner */}
        <div className="p-4 bg-gradient-to-r from-teal-600 via-cyan-600 via-purple-700 to-indigo-900 border-b border-teal-400/30 flex items-center justify-between relative overflow-hidden">
          {/* Shimmer light effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />

          <div className="relative z-10 flex items-center space-x-3">
            {/* Tom Cat Avatar Badge */}
            <div className="relative w-11 h-11 rounded-full bg-slate-950 border-2 border-cyan-300 p-0.5 shadow-xl flex items-center justify-center">
              <div className="w-full h-full rounded-full bg-gradient-to-b from-purple-700 to-teal-800 flex items-center justify-center relative">
                <Sparkles className="w-3.5 h-3.5 text-cyan-200 absolute top-0.5 animate-bounce" />
                <span className="text-sm">🐾</span>
              </div>
            </div>

            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-extrabold text-white text-base tracking-tight">Tom AI Cat Companion</h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-teal-300 text-slate-950 uppercase tracking-widest">
                  Aurora
                </span>
              </div>
              <p className="text-xs text-cyan-100">Interactive Gemini 3.6 Financial Assistant</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="relative z-10 p-1.5 rounded-xl text-cyan-100 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Financial Context Bar */}
        <div className="px-4 py-2.5 bg-purple-950/80 border-b border-purple-800/80 flex items-center justify-between text-xs text-purple-200 font-medium">
          <span>
            Income: <strong className="text-teal-300">{currencySymbol}{totalIncome}</strong>
          </span>
          <span>
            Expenses: <strong className="text-rose-400">{currencySymbol}{totalExpenses}</strong>
          </span>
          <span>
            Health: <strong className="text-teal-300">{financialHealth.score}%</strong>
          </span>
        </div>

        {/* Chat Messages Container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950">
          {chatMessages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex items-start space-x-2.5 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 shadow ${
                    isUser
                      ? 'bg-teal-400 text-slate-950 font-black'
                      : 'bg-purple-800 text-teal-200 border border-teal-400/40'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <span className="text-xs">🐾</span>}
                </div>

                <div className="max-w-[85%] space-y-2">
                  {/* Message Bubble */}
                  <div
                    className={`p-4 rounded-2xl text-xs leading-relaxed shadow-md ${
                      isUser
                        ? 'bg-teal-600 text-white rounded-tr-none font-medium'
                        : 'bg-purple-900/90 text-purple-100 rounded-tl-none border border-teal-500/30'
                    }`}
                  >
                    <div className="whitespace-pre-wrap font-sans">{msg.text}</div>
                    <span
                      className={`text-[10px] mt-1.5 block text-right font-medium ${
                        isUser ? 'text-teal-200' : 'text-purple-300'
                      }`}
                    >
                      {msg.timestamp}
                    </span>
                  </div>

                  {/* Executable Action Card */}
                  {!isUser && msg.suggestedAction && (
                    <div className="p-3.5 rounded-xl bg-purple-950 text-purple-100 border-2 border-teal-400 shadow-xl space-y-2 text-xs">
                      <div className="flex items-center space-x-1.5 text-teal-300 font-bold">
                        <Zap className="w-4 h-4 text-teal-400" />
                        <span>Suggested Action: {msg.suggestedAction.type}</span>
                      </div>

                      <div className="bg-slate-900 p-2 rounded-lg text-purple-200 space-y-1 font-mono text-[11px] border border-purple-800">
                        {Object.entries(msg.suggestedAction.payload || {}).map(([k, v]) => (
                          <div key={k} className="flex justify-between">
                            <span className="text-purple-400">{k}:</span>
                            <span className="text-teal-300 font-bold">{String(v)}</span>
                          </div>
                        ))}
                      </div>

                      {msg.suggestedAction.executed ? (
                        <div className="flex items-center space-x-1.5 text-teal-300 font-bold text-xs py-1">
                          <CheckCircle className="w-4 h-4 text-teal-400" />
                          <span>Action Executed Successfully!</span>
                        </div>
                      ) : (
                        <button
                          onClick={() => executeAiAction(msg.suggestedAction!, msg.id)}
                          className="w-full py-2 px-3 rounded-lg bg-gradient-to-r from-teal-500 to-cyan-400 hover:from-teal-400 hover:to-cyan-300 text-slate-950 font-extrabold text-xs flex items-center justify-center space-x-1 shadow-md transition"
                        >
                          <span>Confirm & Execute</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {isAiLoading && (
            <div className="flex items-center space-x-2 text-xs text-teal-300 p-3 bg-purple-950/80 rounded-xl border border-teal-500/30">
              <Sparkles className="w-4 h-4 text-cyan-300 animate-spin" />
              <span>Tom is scanning financial records with Aurora AI...</span>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Sample Prompt Chips */}
        <div className="p-3 bg-purple-950 border-t border-purple-800/80">
          <p className="text-[11px] text-teal-300 mb-2 font-semibold">Suggested Prompts for Tom Cat 🐾:</p>
          <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
            {samplePrompts.map((p) => (
              <button
                key={p}
                onClick={() => handlePromptClick(p)}
                disabled={isAiLoading}
                className="px-3 py-1.5 rounded-xl bg-purple-900/80 hover:bg-purple-800 text-white text-[11px] whitespace-nowrap border border-teal-500/30 transition disabled:opacity-50 font-medium"
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Input */}
        <form onSubmit={handleSubmit} className="p-3 bg-purple-900/60 border-t border-purple-800 flex items-center space-x-2">
          <input
            type="text"
            placeholder="Ask Tom anything or request a transaction..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isAiLoading}
            className="flex-1 px-4 py-2.5 rounded-xl bg-slate-950 border border-teal-500/30 text-xs text-white placeholder:text-purple-400 focus:outline-none focus:ring-2 focus:ring-teal-400 disabled:opacity-50 font-medium"
          />
          <button
            type="submit"
            disabled={isAiLoading || !input.trim()}
            className="p-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-400 hover:from-teal-400 hover:to-cyan-300 disabled:opacity-40 text-slate-950 font-extrabold transition shadow-md"
          >
            <Send className="w-4 h-4 text-slate-950" />
          </button>
        </form>
      </div>
    </div>
  );
};
