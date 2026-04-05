import React, { useState, useRef } from 'react';
import { Sparkles, Send, Bot, User, Loader2, Image as ImageIcon, MessageSquare, TrendingUp, UserPlus, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { scoreLead, generateFollowUp, recommendProperties, analyzePropertyImage, replyToBuyer } from '../services/geminiService';
import { MOCK_PROPERTIES } from '../constants';
import { Language } from '../types';
import { TRANSLATIONS } from '../i18n';

interface AIAssistantProps {
  lang: Language;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'assistant' | 'user', content: string }[]>([
    { role: 'assistant', content: lang === 'en' ? 'Hello! I\'m your EstatePro AI Assistant. How can I help you close more deals today?' : t.aiAssistant + ' - ' + t.heroSubtitle }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      // Simple intent detection for demo purposes
      let responseText = "";
      if (userMessage.toLowerCase().includes('score') || userMessage.toLowerCase().includes('intent')) {
        const result = await scoreLead(userMessage, lang);
        responseText = `Lead Analysis:\nScore: ${result.score}/100 (${result.category})\nIntent: ${result.intent_level}\nBudget: ${result.budget}\nReason: ${result.reason}`;
      } else if (userMessage.toLowerCase().includes('recommend') || userMessage.toLowerCase().includes('suggest')) {
        const result = await recommendProperties({
          id: '1',
          name: 'Demo Lead',
          budget: 1000000,
          preferredLocation: 'Metropolis',
          propertyType: 'Residential',
          history: [],
          intentScore: 0,
          category: 'Warm'
        }, MOCK_PROPERTIES, lang);
        responseText = `Recommendations:\n${result.recommendations.join('\n')}\n\nReason: ${result.reason}`;
      } else {
        responseText = await replyToBuyer(userMessage, "General property inquiries for Metropolis area.", lang);
      }

      setMessages(prev => [...prev, { role: 'assistant', content: responseText || "I'm sorry, I couldn't process that request." }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'assistant', content: "Error connecting to AI service. Please check your API key." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsLoading(true);
    setMessages(prev => [...prev, { role: 'user', content: `Uploaded image: ${file.name}` }]);

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = (reader.result as string).split(',')[1];
      try {
        const result = await analyzePropertyImage(base64, lang);
        setMessages(prev => [...prev, { role: 'assistant', content: `Image Analysis:\nTitle: ${result.title}\nDescription: ${result.description}\nHighlights:\n- ${result.highlights.join('\n- ')}` }]);
      } catch (error) {
        setMessages(prev => [...prev, { role: 'assistant', content: "Failed to analyze image." }]);
      } finally {
        setIsLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-blue-700 transition-all transform hover:scale-110 z-50"
      >
        <Sparkles className="w-8 h-8" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-28 right-8 w-[400px] max-w-[90vw] h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50 border border-gray-100"
          >
            <div className="p-4 bg-blue-600 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold">EstatePro AI</h3>
                  <p className="text-[10px] text-blue-100">Broker Sales Assistant</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-white/10 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                    m.role === 'user' 
                      ? 'bg-blue-600 text-white rounded-tr-none' 
                      : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-none'
                  }`}>
                    <div className="whitespace-pre-wrap">{m.content}</div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                    <span className="text-xs text-gray-500">AI is thinking...</span>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 bg-white border-t border-gray-100">
              <div className="flex gap-2 mb-3 overflow-x-auto pb-1 no-scrollbar">
                <button 
                  onClick={() => setInput("Score this lead: 'I want a 3BHK in downtown within 1.5M, ready to visit tomorrow.'")}
                  className="flex-shrink-0 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full text-xs font-medium transition-colors flex items-center gap-1.5"
                >
                  <TrendingUp className="w-3 h-3" />
                  Score Lead
                </button>
                <button 
                  onClick={() => setInput("Recommend properties for a budget of $1M in Metropolis.")}
                  className="flex-shrink-0 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full text-xs font-medium transition-colors flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3 h-3" />
                  Recommend
                </button>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-shrink-0 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-full text-xs font-medium transition-colors flex items-center gap-1.5"
                >
                  <ImageIcon className="w-3 h-3" />
                  Analyze Image
                </button>
              </div>

              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask anything..."
                  className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className="p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-50 transition-colors"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageUpload} 
                className="hidden" 
                accept="image/*" 
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
