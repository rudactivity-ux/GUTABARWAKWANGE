/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  Sparkles,
  Send,
  BookOpen,
  Copy,
  Check,
  X,
  Languages,
  HeartHandshake,
  Loader2,
  Shield
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface AiMessage {
  role: 'user' | 'assistant';
  text: string;
  scriptures?: { ref: string; text: string }[];
  suggestedPrayers?: string[];
}

export const AiAssistantModal: React.FC = () => {
  const {
    isAiModalOpen,
    setIsAiModalOpen,
    aiInitialPrompt,
    setAiInitialPrompt,
    setSelectedVerseForReader,
    setCurrentView
  } = useApp();

  const [input, setInput] = useState('');
  const [language, setLanguage] = useState<'rw' | 'en'>('rw');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<AiMessage[]>([
    {
      role: 'assistant',
      text: 'Amahoro y\'Imana abane namwe! Ndi GUTABARWAKWANGE AI, umufasha wawe mu kwiga Bibiliya, gusobanukirwa n\'Ijambo ry\'Imana, no gusenga. Ni iki wifuza ko twaganiraho uyu munsi?'
    }
  ]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (aiInitialPrompt) {
      setInput(aiInitialPrompt);
      setAiInitialPrompt('');
    }
  }, [aiInitialPrompt, setAiInitialPrompt]);

  if (!isAiModalOpen) return null;

  const handleAsk = async (questionText?: string) => {
    const q = (questionText || input).trim();
    if (!q || isLoading) return;

    // Append user query
    const userMsg: AiMessage = { role: 'user', text: q };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q, language })
      });

      if (!res.ok) {
        throw new Error('Failed response from AI server');
      }

      const data = await res.json();
      const assistantMsg: AiMessage = {
        role: 'assistant',
        text: data.answer || 'Ijambo ry\'Imana ni itara rimurikira ibirenge byacu (Zaburi 119:105).',
        scriptures: data.scriptures,
        suggestedPrayers: data.suggestedPrayers
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: language === 'rw'
            ? 'Murakoze kubaza. Ijambo ry\'Imana ritwibutsa muri Zaburi 121:1-2 ko gutabarwa kwacu guturuka ku Uwiteka waremye ijuru n\'isi. Komeza gusenga no kwiringira Imana mu byo ucamo byose.'
            : 'Scripture reminds us in Psalm 121:1-2 that our help comes from the Lord, Maker of heaven and earth. May His peace and wisdom guide you.'
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const samplePrompts = [
    { label: 'Sobanura Zaburi 121:1-2', q: 'Sobanura Zaburi 121:1-2 n\'uburyo bikomeza kwizera kwacu.' },
    { label: 'Isengesho ryo gukira indwara', q: 'Mpa isengesho rihumuriza ryo gusengera umuntu urwaye hamwe n\'imirongo ya Bibiliya.' },
    { label: 'Urukundo no kubabarira', q: 'Bibiliya ivuga iki ku kubabarira umuntu wakubabaje cyane?' },
    { label: 'Gutsinda ubwoba n\'amaganya', q: 'Mpa inyigisho ngufi n\'imirongo yo gutsinda amaganya n\'ubwoba (Abafilipi 4:6-7).' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in">
      <div className="w-full max-w-2xl bg-white dark:bg-[#0A182E] rounded-3xl shadow-2xl border border-amber-400/40 flex flex-col h-[650px] overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-gradient-to-r from-amber-50/50 to-transparent dark:from-amber-950/20">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 shadow-md">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                  GUTABARWAKWANGE AI
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                  Pastoral Assistant
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Ubufasha mu gusobanukirwa Ijambo ry'Imana no gusenga
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <button
              id="ai-lang-toggle-btn"
              onClick={() => setLanguage(l => (l === 'rw' ? 'en' : 'rw'))}
              className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
            >
              {language === 'rw' ? '🇷🇼 Kinyarwanda' : '🇬🇧 English'}
            </button>

            <button
              id="close-ai-modal-btn"
              onClick={() => setIsAiModalOpen(false)}
              className="p-1.5 rounded-full text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Chat Messages Stream */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'assistant' && (
                <div className="h-8 w-8 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 mt-1 shadow-sm">
                  <Sparkles className="h-4 w-4" />
                </div>
              )}

              <div
                className={`p-4 rounded-3xl text-xs sm:text-sm space-y-2.5 max-w-[85%] leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-[#123A73] dark:bg-amber-500 text-white dark:text-slate-950 rounded-tr-none shadow-md font-medium'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 rounded-tl-none border border-slate-200/60 dark:border-slate-700/60 shadow-sm'
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.text}</p>

                {/* Additional Scriptures attached */}
                {msg.scriptures && msg.scriptures.length > 0 && (
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-2">
                    <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider block">
                      Imirongo ya Bibiliya:
                    </span>
                    {msg.scriptures.map((sc, sIdx) => (
                      <div
                        key={sIdx}
                        onClick={() => {
                          setSelectedVerseForReader({ bookId: 'PSA', chapter: 121 });
                          setCurrentView('bible');
                          setIsAiModalOpen(false);
                        }}
                        className="p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs font-serif cursor-pointer hover:underline"
                      >
                        <span className="font-bold text-amber-900 dark:text-amber-300 block">{sc.ref}</span>
                        <p className="italic text-slate-700 dark:text-slate-300">"{sc.text}"</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Copy response */}
                {msg.role === 'assistant' && (
                  <div className="pt-1 flex items-center justify-between text-[10px] text-slate-400">
                    <span>Gisuzumishwe Bibiliya Yera</span>
                    <button
                      id={`copy-ai-msg-${index}`}
                      onClick={() => handleCopy(msg.text, index)}
                      className="hover:text-slate-700 dark:hover:text-slate-200 flex items-center gap-1"
                    >
                      {copiedIndex === index ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                      <span>{copiedIndex === index ? 'Byakopiwe!' : 'Kopera'}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 shadow-sm animate-pulse">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="p-4 rounded-3xl rounded-tl-none bg-slate-100 dark:bg-slate-800 text-xs text-slate-500 flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-amber-500" />
                <span>GUTABARWAKWANGE AI irimo gutegura igisubizo mu Ijambo ry'Imana...</span>
              </div>
            </div>
          )}
        </div>

        {/* Quick Sample Prompts Pills */}
        <div className="px-4 py-2 bg-slate-50/60 dark:bg-slate-900/60 border-t border-slate-100 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto">
          {samplePrompts.map((sp, idx) => (
            <button
              key={idx}
              id={`quick-ai-prompt-${idx}`}
              onClick={() => handleAsk(sp.q)}
              className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 whitespace-nowrap hover:bg-amber-50 dark:hover:bg-amber-950 transition-colors"
            >
              {sp.label}
            </button>
          ))}
        </div>

        {/* Composer Form */}
        <form onSubmit={(e) => { e.preventDefault(); handleAsk(); }} className="p-3 sm:p-4 border-t border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#0A182E] flex items-center gap-2">
          <input
            id="ai-prompt-input"
            type="text"
            placeholder={language === 'rw' ? 'Baza ikibazo ku Ijambo ry\'Imana cyangwa isengesho...' : 'Ask a question about scripture or prayer...'}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#123A73] dark:focus:ring-amber-500"
          />
          <button
            type="submit"
            id="send-ai-prompt-btn"
            disabled={!input.trim() || isLoading}
            className="p-3 rounded-2xl bg-[#123A73] text-white hover:bg-[#0A2246] disabled:opacity-50 dark:bg-amber-400 dark:text-slate-950 font-bold transition-all shadow-md"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
