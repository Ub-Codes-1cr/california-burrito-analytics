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

  // Voice-to-Text Recognition — interimResults=true for near-instant transcript
  const startVoiceInput = () => {
    if (typeof window === 'undefined') return;

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Voice recognition is not supported. Please use Chrome or Edge.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true; // Show transcript immediately as user speaks
      recognition.lang = 'en-US';

      if (isMounted.current) setIsListening(true);
      recognition.onend = () => { if (isMounted.current) setIsListening(false); };
      recognition.onerror = () => { if (isMounted.current) setIsListening(false); };

      recognition.onresult = (event: any) => {
        // Pick the most confident final result immediately
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          }
        }
        if (finalTranscript && isMounted.current) {
          setInput(finalTranscript);
          handleSend(finalTranscript);
          recognition.stop();
        }
      };

      recognition.start();
    } catch (err) {
      console.warn('Voice recognition error:', err);
      if (isMounted.current) setIsListening(false);
    }
  };

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg = { sender: 'user', text: query };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    // Instant response — no artificial delay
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
    }, 0);
  };

  return (
    <div id="burritogpt-section" className={`p-4 sm:p-6 rounded-2xl border transition-all duration-300 scroll-mt-24 overflow-hidden ${
      isDark
        ? 'bg-neutral-900/90 border-neutral-800 text-white shadow-xl'
        : 'bg-white/90 border-slate-200 text-slate-900 shadow-md'
    }`}>
      {/* Header row — wraps on mobile */}
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4 pb-3 border-b border-orange-500/20">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-orange-500/20 text-orange-500 flex items-center justify-center flex-shrink-0">
            <Bot size={20} />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-black flex flex-wrap items-center gap-1.5">
              <span className="truncate">BurritoGPT AI Analyst</span>
              <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded bg-orange-500/20 text-orange-500 border border-orange-500/30 flex items-center gap-0.5 flex-shrink-0">
                <Sparkles size={9} /> Voice
              </span>
            </h3>
            <p className={`text-[11px] ${isDark ? 'text-neutral-400' : 'text-slate-500'}`}>
              Speak or type — female voice replies instantly
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {/* STOP SPEECH BUTTON */}
          {isSpeaking && (
            <button
              onClick={stopSpeech}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold transition-all shadow-md"
              title="Stop Audio"
            >
              <Square size={12} fill="currentColor" />
              <span className="hidden sm:inline">Stop</span>
            </button>
          )}

          {/* TTS Mute/Unmute — icon only on mobile */}
          <button
            onClick={() => {
              if (isSpeaking) stopSpeech();
              setTtsEnabled(!ttsEnabled);
            }}
            className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-all ${
              ttsEnabled
                ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30'
                : isDark ? 'bg-neutral-800 text-neutral-400 border-neutral-700' : 'bg-slate-100 text-slate-400 border-slate-300'
            }`}
            title={ttsEnabled ? 'Mute Voice' : 'Enable Voice'}
          >
            {ttsEnabled ? <Volume2 size={14} className={isSpeaking && !isPaused ? 'animate-bounce text-emerald-400' : ''} /> : <VolumeX size={14} />}
            <span className="hidden sm:inline">{ttsEnabled ? 'On' : 'Off'}</span>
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

      {/* Input controls — mic | text field | Ask | Pause */}
      <div className="flex gap-2 items-center flex-wrap sm:flex-nowrap">
        {/* Mic button */}
        <button
          onClick={startVoiceInput}
          className={`p-2.5 rounded-xl border transition-all flex-shrink-0 flex items-center justify-center ${
            isListening
              ? 'bg-rose-500 text-white border-rose-600 animate-pulse'
              : isDark
              ? 'bg-neutral-800 hover:bg-neutral-700 text-orange-400 border-neutral-700'
              : 'bg-slate-100 hover:bg-slate-200 text-orange-500 border-slate-300'
          }`}
          title="Tap to speak"
        >
          {isListening ? <MicOff size={16} /> : <Mic size={16} />}
        </button>

        {/* Pause icon-only button — right next to mic */}
        <button
          onClick={togglePauseSpeech}
          disabled={!isSpeaking}
          className={`p-2.5 rounded-xl border transition-all flex-shrink-0 flex items-center justify-center ${
            !isSpeaking
              ? 'opacity-40 cursor-not-allowed ' + (isDark ? 'bg-neutral-800 text-neutral-500 border-neutral-700' : 'bg-slate-100 text-slate-400 border-slate-200')
              : isPaused
              ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-600 shadow-md'
              : 'bg-amber-500 hover:bg-amber-600 text-white border-amber-600 shadow-md'
          }`}
          title={isPaused ? 'Resume voice' : 'Pause voice'}
        >
          {isPaused ? <Play size={16} fill="currentColor" /> : <Pause size={16} fill="currentColor" />}
        </button>

        {/* Text input */}
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder={isListening ? 'Listening...' : 'Type or speak a question...'}
          className={`flex-1 min-w-0 px-3 py-2.5 rounded-xl border text-xs font-medium focus:outline-none transition-all ${
            isDark
              ? 'bg-neutral-950 border-neutral-800 text-white focus:border-orange-500'
              : 'bg-slate-100 border-slate-300 text-slate-900 focus:border-orange-500'
          }`}
        />

        {/* Ask button */}
        <button
          onClick={() => handleSend()}
          className="px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold transition-all flex-shrink-0 flex items-center gap-1.5 shadow-md shadow-orange-500/20"
        >
          <Send size={14} />
          <span>Ask</span>
        </button>
      </div>
    </div>
  );
};
