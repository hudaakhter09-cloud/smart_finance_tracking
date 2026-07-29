import React, { useState, useEffect } from 'react';
import { Sparkles, MessageCircle, Bot } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

interface FloatingLumaAvatarProps {
  onOpenCopilot: () => void;
}

export const FloatingLumaAvatar: React.FC<FloatingLumaAvatarProps> = ({ onOpenCopilot }) => {
  const { isAiLoading } = useFinance();
  const [isHovered, setIsHovered] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [speechBubbleText, setSpeechBubbleText] = useState("Meow! I'm Tom 🐾 Your Aurora AI Companion!");

  // Random eye blinking animation
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 200);
    }, 3200);
    return () => clearInterval(blinkInterval);
  }, []);

  // Dynamic speech bubble rotation
  useEffect(() => {
    const speechPhrases = [
      "Meow! I'm Tom 🐾 Your Aurora AI Cat!",
      "Purr-fect! Click me to chat about your budget!",
      "I can scan receipts & track expenses 🐾",
      "Need help reaching your savings goals? 💡",
    ];
    let idx = 0;
    const phraseInterval = setInterval(() => {
      idx = (idx + 1) % speechPhrases.length;
      setSpeechBubbleText(speechPhrases[idx]);
    }, 7000);
    return () => clearInterval(phraseInterval);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end pointer-events-auto">
      {/* Speech Bubble Tooltip - Aurora Borealis Theme */}
      <div
        className={`mb-2 px-4 py-2 rounded-2xl bg-gradient-to-r from-teal-500 via-cyan-500 to-purple-600 text-white shadow-2xl text-xs font-bold flex items-center space-x-2 border border-cyan-300/40 transition-all duration-300 transform ${
          isHovered ? 'scale-105 opacity-100 translate-y-0' : 'scale-95 opacity-90 translate-y-1'
        }`}
      >
        <span className="w-2.5 h-2.5 rounded-full bg-cyan-300 animate-ping" />
        <span className="drop-shadow-md">{speechBubbleText}</span>
        {/* Speech tail */}
        <div className="absolute -bottom-1.5 right-7 w-3 h-3 bg-purple-600 rotate-45 border-r border-b border-cyan-300/40" />
      </div>

      {/* Floating Tom Cat Character Avatar Button */}
      <button
        onClick={onOpenCopilot}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative focus:outline-none transition-transform duration-200 active:scale-95"
        aria-label="Open Tom AI Assistant"
      >
        {/* Aurora Borealis Glowing Aura Ring */}
        <div className="absolute -inset-2 rounded-full bg-gradient-to-tr from-teal-400 via-cyan-400 via-purple-500 to-emerald-300 opacity-80 blur-md group-hover:opacity-100 group-hover:blur-lg transition duration-500 animate-pulse" />

        {/* Outer character ring */}
        <div className="relative w-18 h-18 rounded-full bg-slate-950 border-2 border-cyan-300 p-1 shadow-2xl flex items-center justify-center overflow-visible">
          
          {/* TOM CAT EARS (Top protruding ears) */}
          <div className="absolute -top-3.5 left-2.5 w-4 h-4 bg-purple-800 border-2 border-cyan-300 rotate-[-20deg] rounded-tl-md flex items-center justify-center">
            <div className="w-2 h-2 bg-pink-400/80 rounded-tl-sm" />
          </div>
          <div className="absolute -top-3.5 right-2.5 w-4 h-4 bg-purple-800 border-2 border-cyan-300 rotate-[20deg] rounded-tr-md flex items-center justify-center">
            <div className="w-2 h-2 bg-pink-400/80 rounded-tr-sm" />
          </div>

          {/* Inner character head background - Aurora Gradient */}
          <div className="w-full h-full rounded-full bg-gradient-to-b from-purple-700 via-indigo-900 to-teal-900 flex flex-col items-center justify-center relative overflow-hidden">
            
            {/* Aurora Shimmer Light Line */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent animate-shimmer" />

            {/* Sparkle Crown */}
            <Sparkles className="w-3.5 h-3.5 text-cyan-200 absolute top-1.5 animate-bounce" />

            {/* Tom Cat Face */}
            <div className="flex flex-col items-center mt-2 relative z-10">
              
              {/* Cat Eyes */}
              <div className="flex space-x-3 items-center mb-0.5">
                <div
                  className={`bg-slate-950 rounded-full transition-all duration-150 relative ${
                    isBlinking ? 'h-0.5 w-2.5' : 'h-2.5 w-2.5'
                  }`}
                >
                  <div className="w-1 h-1 bg-cyan-200 rounded-full absolute top-0.5 left-0.5" />
                </div>
                <div
                  className={`bg-slate-950 rounded-full transition-all duration-150 relative ${
                    isBlinking ? 'h-0.5 w-2.5' : 'h-2.5 w-2.5'
                  }`}
                >
                  <div className="w-1 h-1 bg-cyan-200 rounded-full absolute top-0.5 left-0.5" />
                </div>
              </div>

              {/* Cute Nose & Whiskers */}
              <div className="relative flex items-center justify-center">
                {/* Nose */}
                <div className="w-1.5 h-1 bg-pink-300 rounded-b-full mb-0.5" />
                
                {/* Left Whiskers */}
                <div className="absolute -left-4 flex flex-col space-y-0.5">
                  <div className="w-3 h-0.5 bg-cyan-200/60 -rotate-6" />
                  <div className="w-3 h-0.5 bg-cyan-200/60 rotate-6" />
                </div>
                {/* Right Whiskers */}
                <div className="absolute -right-4 flex flex-col space-y-0.5">
                  <div className="w-3 h-0.5 bg-cyan-200/60 rotate-6" />
                  <div className="w-3 h-0.5 bg-cyan-200/60 -rotate-6" />
                </div>
              </div>

              {/* Cat Smile Mouth (w) */}
              <div className="flex text-[9px] font-bold text-cyan-200 leading-none -mt-0.5">
                <span>w</span>
              </div>
            </div>

            {/* Cute Cheeks */}
            <div className="absolute bottom-3 left-2 w-2 h-1 bg-pink-400/60 rounded-full blur-[0.5px]" />
            <div className="absolute bottom-3 right-2 w-2 h-1 bg-pink-400/60 rounded-full blur-[0.5px]" />

            {/* Thinking / Loading Animation */}
            {isAiLoading && (
              <div className="absolute inset-0 bg-purple-950/85 rounded-full flex items-center justify-center z-20">
                <Sparkles className="w-5 h-5 text-teal-300 animate-spin" />
              </div>
            )}
          </div>

          {/* Tom Name Badge */}
          <div className="absolute -bottom-1.5 bg-gradient-to-r from-teal-400 to-cyan-300 text-slate-950 text-[10px] font-black px-2 py-0.2 rounded-full uppercase tracking-wider border border-slate-950 shadow-lg">
            Tom 🐾
          </div>
        </div>

        {/* Online Status Indicator */}
        <span className="absolute top-0 right-0 w-4 h-4 rounded-full bg-teal-400 border-2 border-slate-950 flex items-center justify-center shadow">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
        </span>
      </button>
    </div>
  );
};
