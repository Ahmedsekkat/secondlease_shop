'use client';

import { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Sparkles, X, Send, Globe } from 'lucide-react';
import { useProactiveEngagement } from '@/hooks/useProactiveEngagement';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

type Language = 'darija' | 'french' | 'english';

const languageNames = {
  darija: '🇲🇦 الدارجة',
  french: '🇫🇷 Français',
  english: '🇬🇧 English'
};

export default function AIAssistant() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState<Language | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showWelcomePopup, setShowWelcomePopup] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  
  // Hide AI Assistant on maintenance page
  if (pathname === '/maintenance') {
    return null;
  }
  
  // Proactive engagement
  const { proactiveMessage, dismissMessage } = useProactiveEngagement();

  // Show welcome popup on first visit
  useEffect(() => {
    const hasSeenWelcome = localStorage.getItem('ai-assistant-welcome-seen');
    if (!hasSeenWelcome) {
      setTimeout(() => {
        setShowWelcomePopup(true);
        localStorage.setItem('ai-assistant-welcome-seen', 'true');
      }, 2000); // Show after 2 seconds
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const startConversation = async (lang: Language) => {
    setLanguage(lang);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: lang,
          action: 'start'
        })
      });

      const data = await response.json();
      setMessages([{ role: 'assistant', content: data.message }]);
    } catch (error) {
      console.error('Error starting conversation:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          messages: [...messages, { role: 'user', content: userMessage }]
        })
      });

      const data = await response.json();
      
      if (data.leadCreated) {
        // Show success message
        setMessages(prev => [
          ...prev,
          { role: 'assistant', content: data.message }
        ]);
        
        // Reset after 3 seconds
        setTimeout(() => {
          setMessages([]);
          setLanguage(null);
        }, 3000);
      } else {
        setMessages(prev => [...prev, { role: 'assistant', content: data.message }]);
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: 'Désolé, une erreur est survenue. Pouvez-vous réessayer?' }
      ]);
    } finally {
      setIsLoading(false);
      // Refocus input after sending message
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 right-4 md:bottom-6 md:right-6 bg-gradient-to-br from-[#c41e3a] to-[#a01828] hover:from-[#a01828] hover:to-[#8a1422] text-white rounded-full p-3 md:p-4 shadow-lg transition-all duration-300 hover:scale-110 z-50 group"
        >
          <Sparkles className="h-5 w-5 md:h-6 md:w-6 animate-pulse" />
          <span className="absolute -top-1 -right-1 bg-green-500 w-3 h-3 rounded-full animate-pulse"></span>
          <div className="absolute bottom-full right-0 mb-2 bg-gray-900 text-white text-sm px-4 py-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl hidden md:block">
            <p className="font-semibold">مرحبا بيك 👋</p>
            <p className="text-xs mt-1">انا المساعد الخاص بيك فاش نقدر نعاونك</p>
          </div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed inset-0 md:inset-auto md:bottom-6 md:right-6 md:w-96 md:h-[600px] w-full h-full bg-white md:rounded-2xl shadow-2xl flex flex-col z-50 md:border border-gray-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#c41e3a] to-[#a01828] text-white p-4 md:rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-full">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold">🤖 Assistant IA Second Lease</h3>
                <p className="text-xs text-white/80">En ligne 24/7 🟢</p>
              </div>
            </div>
            <button
              onClick={() => {
                setIsOpen(false);
                setMessages([]);
                setLanguage(null);
              }}
              className="hover:bg-white/20 p-2 rounded-full transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Language Selection */}
          {!language && (
            <div className="flex-1 flex flex-col items-center justify-center p-6 bg-gray-50">
              <Globe className="h-16 w-16 text-[#c41e3a] mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">Choisissez votre langue</h3>
              <p className="text-gray-600 text-center mb-6">Select your language / اختر لغتك</p>
              <div className="space-y-3 w-full">
                {(Object.keys(languageNames) as Language[]).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => startConversation(lang)}
                    className="w-full bg-white hover:bg-[#c41e3a] hover:text-white text-gray-800 font-semibold py-4 px-6 rounded-xl border-2 border-gray-200 hover:border-[#c41e3a] transition-all duration-300 text-lg"
                  >
                    {languageNames[lang]}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          {language && (
            <>
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        msg.role === 'user'
                          ? 'bg-[#c41e3a] text-white rounded-br-none'
                          : 'bg-white text-gray-800 rounded-bl-none shadow-sm border border-gray-100'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white rounded-2xl px-4 py-3 shadow-sm border border-gray-100">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="p-3 md:p-4 bg-white border-t border-gray-200 md:rounded-b-2xl">
                <div className="flex gap-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder={
                      language === 'darija' ? 'اكتب رسالتك...' :
                      language === 'french' ? 'Écrivez votre message...' :
                      'Type your message...'
                    }
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c41e3a] focus:border-transparent"
                    disabled={isLoading}
                    autoFocus
                  />
                  <button
                    onClick={sendMessage}
                    disabled={!input.trim() || isLoading}
                    className="bg-[#c41e3a] hover:bg-[#a01828] text-white p-3 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="h-5 w-5" />
                  </button>
                </div>
                <button
                  onClick={() => {
                    setMessages([]);
                    setLanguage(null);
                  }}
                  className="text-xs text-gray-500 hover:text-gray-700 mt-2"
                >
                  Changer de langue
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Welcome Popup */}
      {showWelcomePopup && !isOpen && (
        <div className="fixed bottom-20 right-4 left-4 md:left-auto md:bottom-24 md:right-6 bg-white rounded-2xl shadow-2xl p-4 md:p-6 md:max-w-sm z-50 animate-bounce border-2 border-[#c41e3a]">
          <button
            onClick={() => setShowWelcomePopup(false)}
            className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="flex items-start gap-3 md:gap-4">
            <div className="bg-gradient-to-br from-[#c41e3a] to-[#a01828] p-2 md:p-3 rounded-full flex-shrink-0">
              <Sparkles className="h-5 w-5 md:h-6 md:w-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 mb-1 md:mb-2 text-sm md:text-base">🤖 Assistant IA Disponible!</h3>
              <p className="text-xs md:text-sm text-gray-600 mb-2 md:mb-3">
                Besoin d'aide? Notre assistant IA est là pour vous guider 24/7!
              </p>
              <button
                onClick={() => {
                  setShowWelcomePopup(false);
                  setIsOpen(true);
                }}
                className="bg-[#c41e3a] hover:bg-[#a01828] text-white text-sm px-4 py-2 rounded-lg transition-colors w-full font-semibold"
              >
                Discuter Maintenant →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Proactive Engagement Popup */}
      {proactiveMessage && !isOpen && !showWelcomePopup && (
        <div className="fixed bottom-20 right-4 left-4 md:left-auto md:bottom-24 md:right-6 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-2xl p-4 md:p-5 md:max-w-sm z-50 border-2 border-[#c41e3a] animate-slide-up">
          <button
            onClick={dismissMessage}
            className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="flex items-start gap-3 md:gap-4">
            <div className="bg-gradient-to-br from-[#c41e3a] to-[#a01828] p-2 md:p-3 rounded-full flex-shrink-0 animate-pulse">
              <Sparkles className="h-5 w-5 md:h-6 md:w-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 mb-1 text-sm md:text-base flex items-center gap-2">
                🤖 Assistant IA
                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">En ligne</span>
              </h3>
              <p className="text-xs md:text-sm text-gray-700 mb-3 leading-relaxed">
                {proactiveMessage.message}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    dismissMessage();
                    setIsOpen(true);
                  }}
                  className="flex-1 bg-[#c41e3a] hover:bg-[#a01828] text-white text-xs md:text-sm px-3 py-2 rounded-lg transition-colors font-semibold"
                >
                  Discuter 💬
                </button>
                <button
                  onClick={dismissMessage}
                  className="px-3 py-2 text-xs md:text-sm text-gray-600 hover:text-gray-800 transition-colors"
                >
                  Plus tard
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
