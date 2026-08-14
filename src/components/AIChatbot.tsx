'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Bot, Send, Sparkles, User, RefreshCw, ChevronRight, Mic, MicOff, Volume2, VolumeX, Square, Pause, Play } from 'lucide-react';

interface AIChatbotProps {
  summary: any;
  outletPerf: any[];
  groupPerf: any[];
  topItems: any[];
  hourlyTrends: any[];
  theme: 'dark' | 'light';
}

export const AIChatbot: React.FC<AIChatbotProps> = ({
  summary,
  outletPerf,
  groupPerf,
  topItems,
  hourlyTrends,
  theme
}) => {
  const isDark = theme === 'dark';

  // Guard all async state updates against unmounted component
  const isMounted = useRef(true);
  useEffect(() => {
    isMounted.current = true;
    return () => {
      isMounted.current = false;
      // Cancel any ongoing speech on unmount
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "👋 Hello Executive! I am **BurritoGPT**, your voice-enabled AI restaurant analyst. Ask me any question using text or voice dictation, and I will speak the response back to you!"
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Speech Recognition (Voice-to-Text) State
  const [isListening, setIsListening] = useState(false);
  
  // Text-to-Speech (Omni Female Voice Output) State
  const [ttsEnabled, setTtsEnabled] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const formatINR = (val: number) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  const suggestedQuestions = [
    "Which outlet generates the highest revenue?",
    "What is the top selling menu item?",
    "When are our peak operational hours?",
    "What is our Average Order Value (AOV)?"
  ];

  // Pause / Resume Speech function
  const togglePauseSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (window.speechSynthesis.speaking) {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
          setIsPaused(false);
        } else {
          window.speechSynthesis.pause();
          setIsPaused(true);
        }
      }
    }
  };

  // Stop speaking function
  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setIsPaused(false);
    }
  };

  // Omni Female Text-to-Speech synthesizer helper
  const speakResponse = (text: string) => {
    if (!ttsEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    
    try {
      window.speechSynthesis.cancel();
      setIsPaused(false);
      
      const cleanText = text.replace(/\*\*/g, '').replace(/#/g, '').replace(/[-•]/g, '');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 1.0;
      utterance.pitch = 1.1; // Slightly higher pitch for natural female tone

      const voices = window.speechSynthesis.getVoices();
      const femaleVoice = voices.find(
        (v) =>
          v.name.includes('Female') ||
          v.name.includes('Zira') ||
          v.name.includes('Google UK English Female') ||
          v.name.includes('Samantha') ||
          v.name.includes('Victoria') ||
          v.name.includes('Natural')
      );
      if (femaleVoice) {
        utterance.voice = femaleVoice;
      }

      utterance.onstart = () => {
        if (isMounted.current) { setIsSpeaking(true); setIsPaused(false); }
      };
      utterance.onend = () => {
        if (isMounted.current) { setIsSpeaking(false); setIsPaused(false); }
      };
      utterance.onerror = () => {
        if (isMounted.current) { setIsSpeaking(false); setIsPaused(false); }
      };

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('SpeechSynthesis error:', e);
    }
  };

  // Voice-to-Text Recognition setup
  const startVoiceInput = () => {
    if (typeof window === 'undefined') return;

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Voice recognition is not supported in this browser. Please use Chrome/Edge.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = () => setIsListening(false);

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInput(transcript);
          handleSend(transcript);
        }
      };

      recognition.start();
    } catch (err) {
      console.warn('Voice recognition initialization error:', err);
      setIsListening(false);
    }
  };

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg = { sender: 'user', text: query };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    setTimeout(() => {
      if (!isMounted.current) return;
      let botResponse = "I've analyzed the 300,000 record dataset. ";
      const q = query.toLowerCase();

      if (q.includes('outlet') || q.includes('location') || q.includes('store')) {
        const topOutlet = outletPerf?.[0] || { Outlet_Name: 'HSR Layout', revenue: 0 };
        const lowestOutlet = outletPerf?.[outletPerf.length - 1] || { Outlet_Name: 'Whitefield', revenue: 0 };
        botResponse = `🏆 **Outlet Analysis**:\n- Top Outlet: **${topOutlet.Outlet_Name}** generating **${formatINR(topOutlet.revenue)}**.\n- Lowest Outlet: **${lowestOutlet.Outlet_Name}** generating **${formatINR(lowestOutlet.revenue)}**.\n- Recommendation: Focus aggregator promotions on ${lowestOutlet.Outlet_Name} to boost volume.`;
      } else if (q.includes('item') || q.includes('seller') || q.includes('food') || q.includes('burger')) {
        const top1 = topItems?.[0] || { Item: 'Crispy Chicken Burger', revenue: 0 };
        const topCat = groupPerf?.[0] || { Group: 'Burgers', revenue: 0 };
        botResponse = `🍔 **Menu Intelligence**:\n- #1 Best Seller Item: **${top1.Item}** bringing in **${formatINR(top1.revenue)}**.\n- Top Menu Category: **${topCat.Group}** contributing **${formatINR(topCat.revenue)}** in total sales.`;
      } else if (q.includes('peak') || q.includes('hour') || q.includes('time') || q.includes('staff')) {
        const peakH = hourlyTrends?.[0]?.Hour || 20;
        botResponse = `⏰ **Peak Operations**:\n- Sales peak sharply at **${peakH}:00 HRS**.\n- Action Item: Ensure maximum kitchen line prep and staff scheduling between **${peakH - 1}:00 and ${peakH + 2}:00 HRS**.`;
      } else if (q.includes('aov') || q.includes('revenue') || q.includes('total') || q.includes('order')) {
        botResponse = `💰 **Financial Overview**:\n- Total Revenue: **${formatINR(summary?.total_revenue || 69480952)}**\n- Total Bills/Orders: **${(summary?.total_orders || 110478).toLocaleString()}**\n- Average Order Value (AOV): **${formatINR(summary?.avg_order_value || 629)}**\n- Items Sold: **${(summary?.total_items_sold || 434448).toLocaleString()}**`;
      } else {
        botResponse = `📊 Based on 300,000 transaction records:\n- Total Network Sales: **${formatINR(summary?.total_revenue || 69480952)}** across 6 Bangalore outlets.\n- Top Outlet: **${outletPerf?.[0]?.Outlet_Name || 'Koramangala'}**\n- Top Seller: **${topItems?.[0]?.Item || 'Crispy Chicken Burger'}**.`;
      }

      setMessages((prev) => [...prev, { sender: 'bot', text: botResponse }]);
      setIsTyping(false);
      speakResponse(botResponse);
    }, 600);
  };

  return (
    <div id="burritogpt-section" className={`p-6 rounded-2xl border transition-all duration-300 scroll-mt-24 ${
      isDark
        ? 'bg-neutral-900/90 border-neutral-800 text-white shadow-xl'
        : 'bg-white/90 border-slate-200 text-slate-900 shadow-md'
    }`}>
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-orange-500/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-500/20 text-orange-500 flex items-center justify-center">
            <Bot size={22} />
          </div>
          <div>
            <h3 className="text-base font-black flex items-center gap-2">
              BurritoGPT Voice-to-Text & Female Audio AI Analyst
              <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-orange-500/20 text-orange-500 border border-orange-500/30 flex items-center gap-1">
                <Sparkles size={10} /> Voice Enabled
              </span>
            </h3>
            <p className={`text-xs ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
              Speak questions via microphone or type text to receive female voice answers
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* STOP SPEECH BUTTON */}
          {isSpeaking && (
            <button
              onClick={stopSpeech}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold transition-all shadow-md"
              title="Stop Audio Speech"
            >
              <Square size={13} fill="currentColor" />
              <span>Stop</span>
            </button>
          )}

          {/* TTS Mute/Unmute Toggle */}
          <button
            onClick={() => {
              if (isSpeaking) stopSpeech();
              setTtsEnabled(!ttsEnabled);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
              ttsEnabled
                ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30'
                : 'bg-neutral-800 text-neutral-400 border-neutral-700'
            }`}
            title={ttsEnabled ? 'Mute Voice Output' : 'Enable Voice Output'}
          >
            {ttsEnabled ? <Volume2 size={14} className={isSpeaking && !isPaused ? 'animate-bounce text-emerald-400' : ''} /> : <VolumeX size={14} />}
            <span>{ttsEnabled ? 'Voice On' : 'Voice Off'}</span>
          </button>
        </div>
      </div>

      {/* Suggested Questions */}
      <div className="flex flex-wrap gap-2 mb-4">
        {suggestedQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            className={`text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all flex items-center gap-1 hover:scale-105 ${
              isDark
                ? 'bg-neutral-800/80 hover:bg-neutral-700 text-neutral-300 border-neutral-700'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-300'
            }`}
          >
            <span>{q}</span>
            <ChevronRight size={13} className="text-orange-500" />
          </button>
        ))}
      </div>

      {/* Chat Messages Window */}
      <div className={`h-64 overflow-y-auto p-4 rounded-xl border mb-4 space-y-3 ${
        isDark ? 'bg-neutral-950 border-neutral-800' : 'bg-slate-50 border-slate-200'
      }`}>
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-2.5 ${m.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 ${
              m.sender === 'user'
                ? 'bg-orange-500 text-white'
                : 'bg-neutral-800 text-orange-400 border border-orange-500/30'
            }`}>
              {m.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
            </div>
            <div className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
              m.sender === 'user'
                ? 'bg-orange-500 text-white font-medium rounded-tr-none'
                : isDark
                ? 'bg-neutral-900 border border-neutral-800 text-neutral-200 rounded-tl-none whitespace-pre-line'
                : 'bg-white border border-slate-200 text-slate-800 shadow-sm rounded-tl-none whitespace-pre-line'
            }`}>
              {m.text}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-orange-500 font-semibold">
            <RefreshCw size={14} className="animate-spin" />
            <span>BurritoGPT is analyzing SQL dataset & generating female voice response...</span>
          </div>
        )}
      </div>

      {/* Input controls with Mic, Ask AI, and PAUSE/RESUME Button */}
      <div className="flex gap-2 items-center">
        <button
          onClick={startVoiceInput}
          className={`p-2.5 rounded-xl border transition-all flex items-center justify-center ${
            isListening
              ? 'bg-rose-500 text-white border-rose-600 animate-pulse'
              : isDark
              ? 'bg-neutral-800 hover:bg-neutral-700 text-orange-400 border-neutral-700'
              : 'bg-slate-100 hover:bg-slate-200 text-orange-500 border-slate-300'
          }`}
          title="Click to speak (Voice-to-Text)"
        >
          {isListening ? <MicOff size={16} /> : <Mic size={16} />}
        </button>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder={isListening ? "Listening to your voice..." : "Ask BurritoGPT or click mic to speak..."}
          className={`flex-1 px-4 py-2.5 rounded-xl border text-xs font-medium focus:outline-none transition-all ${
            isDark
              ? 'bg-neutral-950 border-neutral-800 text-white focus:border-orange-500'
              : 'bg-slate-100 border-slate-300 text-slate-900 focus:border-orange-500'
          }`}
        />

        <button
          onClick={() => handleSend()}
          className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-md shadow-orange-500/20"
        >
          <Send size={14} />
          <span>Ask AI</span>
        </button>

        {/* PAUSE / RESUME SPEECH BUTTON RIGHT NEXT TO ASK AI */}
        <button
          onClick={togglePauseSpeech}
          disabled={!isSpeaking}
          className={`px-4 py-2.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-1.5 ${
            !isSpeaking
              ? 'opacity-50 cursor-not-allowed bg-neutral-800 text-neutral-500 border-neutral-700'
              : isPaused
              ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-600 shadow-md'
              : 'bg-amber-500 hover:bg-amber-600 text-white border-amber-600 shadow-md'
          }`}
          title={isPaused ? "Resume Female Voice" : "Pause Female Voice"}
        >
          {isPaused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
          <span>{isPaused ? 'Resume' : 'Pause'}</span>
        </button>
      </div>
    </div>
  );
};
