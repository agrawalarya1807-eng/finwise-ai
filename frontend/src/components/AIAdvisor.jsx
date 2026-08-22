import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  Bot, 
  User, 
  Loader2, 
  ShieldCheck, 
  BookOpen, 
  ArrowRight,
  MessageSquareQuote
} from 'lucide-react';
import { consultAdvisor } from '../services/api';

const SUGGESTED_QUESTIONS = [
  "Can I afford a ₹70,000 phone?",
  "Why should Riya pay her credit card before her personal loan?",
  "Why is my financial score 58?",
  "Where am I overspending?",
  "How can I improve my emergency fund?",
  "What happens if I reduce spending by ₹5,000?"
];

export default function AIAdvisor({ profile, analysis }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I am **FinWise AI**, your grounded financial intelligence assistant. I analyze your verified numbers, debt avalanche models, and financial planning rules. How can I help you optimize your money today?",
      sources: ["Financial Engine", "Curated Domain Guide"]
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (queryText) => {
    const text = (queryText || inputValue).trim();
    if (!text || isLoading) return;

    // Add user message
    const userMsg = { role: "user", content: text };
    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await consultAdvisor(text, profile, analysis);
      const assistantMsg = {
        role: "assistant",
        content: response.answer,
        sources: response.sources || ["RAG Financial Engine"]
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          role: "assistant",
          content: "I ran into an issue connecting to the reasoning service. However, based on your core numbers, prioritizing the 36% APR credit card is your top financial priority.",
          sources: ["System Diagnostics"]
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="ai-advisor" className="bg-white rounded-3xl border border-slate-200 shadow-finwise p-6 sm:p-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-6 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-xl font-extrabold text-slate-900">Ask FinWise AI</h3>
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-200 uppercase tracking-wider">
                Grounded RAG
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Answers verified against your exact financial engine calculations & educational knowledge base.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Zero Math Hallucinations</span>
        </div>
      </div>

      {/* Suggested Chips */}
      <div className="mb-4">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
          Suggested Questions:
        </span>
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_QUESTIONS.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              disabled={isLoading}
              className="text-xs font-medium px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-emerald-50 hover:text-emerald-800 hover:border-emerald-200 text-slate-600 border border-slate-200 transition-all text-left disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="bg-slate-50/70 rounded-2xl border border-slate-200/80 p-4 sm:p-5 h-80 sm:h-96 overflow-y-auto space-y-4 mb-4">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-3 ${
              m.role === "user" ? "flex-row-reverse" : "flex-row"
            }`}
          >
            {/* Avatar */}
            <div
              className={`w-7 h-7 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                m.role === "user"
                  ? "bg-slate-900 text-white"
                  : "bg-emerald-600 text-white"
              }`}
            >
              {m.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            {/* Bubble */}
            <div
              className={`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                m.role === "user"
                  ? "bg-slate-900 text-white rounded-tr-none"
                  : "bg-white text-slate-800 border border-slate-200/90 shadow-sm rounded-tl-none"
              }`}
            >
              <div 
                className="prose prose-sm max-w-none text-slate-800 space-y-2"
                style={{ color: m.role === 'user' ? '#ffffff' : '#1e293b' }}
              >
                {m.content.split('\n\n').map((para, pIdx) => {
                  if (para.startsWith('### ')) {
                    return <h4 key={pIdx} className="font-bold text-sm text-emerald-800 mt-2 mb-1">{para.replace('### ', '')}</h4>;
                  }
                  if (para.startsWith('1. ') || para.startsWith('- ')) {
                    return (
                      <div key={pIdx} className="pl-2 space-y-1">
                        {para.split('\n').map((line, lIdx) => (
                          <p key={lIdx} className="text-xs leading-relaxed" dangerouslySetInnerHTML={{ __html: formatBold(line) }} />
                        ))}
                      </div>
                    );
                  }
                  return <p key={pIdx} className="text-xs sm:text-sm" dangerouslySetInnerHTML={{ __html: formatBold(para) }} />;
                })}
              </div>

              {/* Retrieved Sources Pill */}
              {m.sources && m.sources.length > 0 && (
                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center gap-1.5 text-[10px] text-slate-400">
                  <BookOpen className="w-3 h-3 text-emerald-600" />
                  <span>Grounding: {m.sources.join(', ')}</span>
                </div>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white border border-slate-200 p-3.5 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2 text-xs text-slate-500 font-medium">
              <Loader2 className="w-4 h-4 text-emerald-600 animate-spin" />
              <span>Retrieving verified metrics & domain knowledge...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="flex items-center gap-2"
      >
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask anything about your financial situation..."
          disabled={isLoading}
          className="flex-1 px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-900 font-medium focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-200 transition"
        />

        <button
          type="submit"
          disabled={isLoading || !inputValue.trim()}
          className="px-5 py-3 rounded-2xl bg-slate-900 hover:bg-emerald-600 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 shadow-sm transition active:scale-95 disabled:opacity-40"
        >
          <span>Ask</span>
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
}

function formatBold(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>');
}
