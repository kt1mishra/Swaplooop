import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../services/api';
import {
  Bot,
  Send,
  X,
  Minus,
  Trash2,
  Sparkles,
  AlertCircle,
  MessageCircle,
  RotateCcw
} from 'lucide-react';

const createChatMessage = (role, text, extra = {}) => ({
  id: `${role}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  role,
  text,
  timestamp: new Date().toISOString(),
  ...extra
});

const WELCOME_TEXT =
  "Hey! Welcome to Swaploop. I'm your AI assistant. I can help you with buying, selling, exchanging products, account verification and other platform-related queries. How can I help you today?";

const SUGGESTED_QUESTIONS = [
  'How can I sell my products?',
  'How do I buy an item?',
  'How does student verification work?',
  'Can I exchange products instead of paying?',
  'How can I contact a seller?',
  'What happens when an item is sold?'
];

/**
 * Safely renders bold (**text**) and line breaks as React nodes without innerHTML.
 */
function renderFormattedMessage(text) {
  const lines = String(text || '').split('\n');
  return lines.map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    const renderedParts = parts.map((part, partIdx) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={partIdx} className="font-bold">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <React.Fragment key={partIdx}>{part}</React.Fragment>;
    });

    return (
      <React.Fragment key={lineIdx}>
        {renderedParts}
        {lineIdx < lines.length - 1 && <br />}
      </React.Fragment>
    );
  });
}

export const SwaploopAIAssistant = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(() => [
    createChatMessage('assistant', WELCOME_TEXT, { id: 'welcome' })
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Scroll to newest message smoothly
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [isOpen]);

  const showSuggestions = messages.length <= 1 && !isLoading;

  const sendMessage = async (rawText) => {
    const text = String(rawText ?? inputValue).trim();
    if (!text || isLoading) return;

    setErrorMsg('');
    setInputValue('');

    const userMsg = createChatMessage('user', text);

    const conversationHistory = messages
      .filter((m) => m.id !== 'welcome' && !m.isError)
      .map((m) => ({
        role: m.role === 'user' ? 'user' : 'model',
        text: m.text
      }));

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const response = await api.sendChatMessage({
        message: text,
        history: conversationHistory,
        currentPage: location.pathname
      });

      const assistantMsg = createChatMessage('assistant', response.reply);

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      const friendlyError =
        err?.message && !err.message.includes('Failed to fetch')
          ? err.message
          : 'Swaploop AI Assistant is temporarily unavailable right now. Please make sure the backend server is running and try again.';

      setErrorMsg(friendlyError);
      setMessages((prev) => [
        ...prev,
        createChatMessage('assistant', friendlyError, { isError: true })
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleClearChat = () => {
    if (isLoading) return;
    setMessages([createChatMessage('assistant', WELCOME_TEXT, { id: 'welcome' })]);
    setErrorMsg('');
    inputRef.current?.focus();
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3">
      {/* Chat Window */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Swaploop AI Assistant"
          className="w-[calc(100vw-2rem)] sm:w-[400px] h-[540px] max-h-[calc(100vh-6rem)] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200"
        >
          {/* Header */}
          <div className="bg-[#0b2546] text-white px-4 py-3.5 flex items-center justify-between gap-2 shrink-0 border-b border-white/10">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-2xl bg-[#ea580c] flex items-center justify-center shadow-md shrink-0 relative">
                <Bot className="w-5 h-5 text-white" />
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#0b2546]" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-extrabold tracking-tight truncate">
                    Swaploop AI Assistant
                  </h3>
                  <Sparkles className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                </div>
                <p className="text-[11px] text-slate-300 truncate">
                  Campus Buy & Sell Support • Powered by Gemini
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {/* Optional WhatsApp escalation link preserving human support */}
              <a
                href="https://wa.me/918303877515?text=Hi%20SwapLoop%20Support,%20I%20have%20a%20question%20about%20buying%20or%20selling"
                target="_blank"
                rel="noopener noreferrer"
                title="Human Support on WhatsApp"
                className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>

              {/* Clear Chat Button */}
              <button
                type="button"
                onClick={handleClearChat}
                disabled={isLoading || messages.length <= 1}
                title="Clear Chat"
                aria-label="Clear Chat"
                className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-colors disabled:opacity-40 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              {/* Minimize Button */}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Minimize"
                aria-label="Minimize chat"
                className="p-2 text-slate-300 hover:text-white hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close"
                aria-label="Close chat"
                className="p-2 text-slate-300 hover:text-white hover:bg-[#ea580c] rounded-xl transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/80">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <div
                      className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 mb-0.5 ${
                        msg.isError
                          ? 'bg-rose-100 text-rose-600'
                          : 'bg-[#0b2546] text-white'
                      }`}
                    >
                      {msg.isError ? (
                        <AlertCircle className="w-4 h-4" />
                      ) : (
                        <Bot className="w-4 h-4 text-orange-400" />
                      )}
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed shadow-2xs ${
                      isUser
                        ? 'bg-[#0b2546] text-white rounded-br-xs'
                        : msg.isError
                        ? 'bg-rose-50 text-rose-800 border border-rose-200 rounded-bl-xs'
                        : 'bg-white text-slate-800 border border-slate-200/90 rounded-bl-xs'
                    }`}
                  >
                    <div>{renderFormattedMessage(msg.text)}</div>
                    <span
                      className={`block text-[10px] mt-1 ${
                        isUser
                          ? 'text-blue-200 text-right'
                          : msg.isError
                          ? 'text-rose-400'
                          : 'text-slate-400'
                      }`}
                    >
                      {new Date(msg.timestamp).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Suggested Questions */}
            {showSuggestions && (
              <div className="pt-2 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">
                  Suggested Questions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_QUESTIONS.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => sendMessage(question)}
                      className="text-left text-xs font-semibold px-3 py-1.5 rounded-xl bg-white hover:bg-[#ea580c] text-[#0b2546] hover:text-white border border-slate-200 hover:border-[#ea580c] transition-all shadow-2xs cursor-pointer"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Typing Indicator */}
            {isLoading && (
              <div className="flex items-end gap-2 justify-start">
                <div className="w-7 h-7 rounded-xl bg-[#0b2546] text-white flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-orange-400" />
                </div>
                <div className="bg-white border border-slate-200/90 rounded-2xl rounded-bl-xs px-4 py-3 shadow-2xs flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#ea580c] animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-2 h-2 rounded-full bg-[#ea580c] animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-2 h-2 rounded-full bg-[#ea580c] animate-bounce" />
                  <span className="text-[11px] text-slate-400 font-medium ml-1.5">
                    Thinking...
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Footer Error Notice (if transient) & Input Form */}
          <div className="bg-white border-t border-slate-200 p-3 shrink-0 space-y-2">
            {errorMsg && (
              <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-800">
                <span className="truncate">AI connection issue — you can try again or clear chat.</span>
                <button
                  type="button"
                  onClick={handleClearChat}
                  className="font-bold text-[#ea580c] hover:underline shrink-0 flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about buying, selling, verification..."
                disabled={isLoading}
                maxLength={2000}
                aria-label="Message Swaploop AI Assistant"
                className="flex-1 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#ea580c] focus:ring-2 focus:ring-orange-500/20 disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                aria-label="Send message"
                className="px-3.5 py-2.5 bg-[#0b2546] hover:bg-[#ea580c] text-white rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm disabled:opacity-40 disabled:hover:bg-[#0b2546] cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating Launcher Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close Swaploop AI Assistant' : 'Open Swaploop AI Assistant'}
        className="flex items-center gap-2.5 px-4 py-3 bg-[#0b2546] hover:bg-[#ea580c] text-white rounded-full shadow-xl border border-white/15 font-bold text-xs sm:text-sm transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95 group"
      >
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
        {isOpen ? (
          <X className="w-5 h-5 text-white" />
        ) : (
          <Bot className="w-5 h-5 text-orange-400 group-hover:text-white transition-colors" />
        )}
        <span>{isOpen ? 'Close Assistant' : 'Swaploop AI Assistant'}</span>
      </button>
    </div>
  );
};

export default SwaploopAIAssistant;
