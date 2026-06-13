"use client";

import { useState, useRef, useEffect } from "react";
import { Bot, X, MessageSquare, Send, Sparkles, AlertTriangle } from "lucide-react";
import { aiChatResponses } from "@/lib/data";

interface ChatMessage {
  sender: "user" | "ai";
  text: string;
}

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "ai",
      text: "Hello! I'm PawSphere AI. Ask me general pet care, nutrition, or wellness questions. Please remember, I provide guidance only; urgent symptoms require a licensed vet.",
    },
  ]);
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: ChatMessage = { sender: "user", text };
    setMessages((prev) => [...prev, userMessage]);
    setInputText("");

    // Simulate AI response
    setTimeout(() => {
      // Find matches in pre-written responses
      const match = aiChatResponses.find((r) =>
        text.toLowerCase().includes(r.question.toLowerCase()) ||
        r.question.toLowerCase().includes(text.toLowerCase())
      );

      const responseText = match
        ? match.answer
        : "I can help you with basic symptoms or wellness questions, but I'm not sure about that one. For health issues, please consult a licensed vet. Try asking: 'My cat missed a vaccine', 'What food is good for a 3-month puppy', 'My dog is vomiting' or 'How do I find a vet near me'.";

      setMessages((prev) => [...prev, { sender: "ai", text: responseText }]);
    }, 800);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputText);
  };

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  return (
    <div className="fixed bottom-6 right-6 z-50 font-body">
      {/* Chat Bubble Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="p-4 bg-teal dark:bg-teal-light text-white hover:bg-teal-dark dark:hover:bg-teal rounded-full shadow-lg hover:shadow-teal/20 transition-all hover:scale-110 active:scale-95 group relative flex items-center justify-center border border-teal/10"
          aria-label="Open PawSphere AI Assistant"
          id="open-ai-chat-btn"
        >
          <Bot className="h-6 w-6" />
          <span className="absolute -top-2 -right-2 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-coral opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-coral"></span>
          </span>
        </button>
      )}

      {/* Chat Box */}
      {isOpen && (
        <div
          className="w-[360px] sm:w-[400px] h-[500px] glass-strong rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-border/20 animate-slide-up"
          id="ai-chat-container"
        >
          {/* Header */}
          <div className="p-4 bg-teal dark:bg-teal-dark text-white flex items-center justify-between border-b border-teal-dark/10">
            <div className="flex items-center space-x-2">
              <div className="p-1.5 bg-white/10 rounded-lg">
                <Sparkles className="h-5 w-5 text-coral-light" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-sm">PawSphere AI</h3>
                <span className="text-[10px] text-teal-light/80 block">Virtual Assistant</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 hover:bg-white/10 rounded-lg transition-all"
              aria-label="Close chat"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Warning Banner */}
          <div className="px-4 py-2 bg-coral/10 dark:bg-coral/20 border-b border-coral/10 text-xs text-coral dark:text-coral-light flex items-start space-x-2">
            <AlertTriangle className="h-4.5 w-4.5 flex-shrink-0 mt-0.5" />
            <p className="leading-tight font-medium">
              Disclaimer: AI provides general guidance only. For any medical emergency or symptoms, consult a licensed vet immediately.
            </p>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-surface/50 dark:bg-surface-secondary/50">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    msg.sender === "user"
                      ? "bg-teal dark:bg-teal-light text-white rounded-br-none"
                      : "bg-surface dark:bg-surface-secondary border border-border/10 text-navy dark:text-foreground rounded-bl-none"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="px-4 py-2 bg-surface-secondary/50 dark:bg-cream-dark/50 border-t border-border/10 flex flex-wrap gap-1.5">
            <button
              onClick={() => handleSendMessage("My cat missed a vaccine. What should I do?")}
              className="text-[11px] px-2.5 py-1 bg-surface dark:bg-surface-secondary border border-border/10 hover:border-teal/50 dark:hover:border-teal-light/50 text-navy-light dark:text-navy-light rounded-lg transition-all"
            >
              Cat missed vaccine
            </button>
            <button
              onClick={() => handleSendMessage("What food is good for a 3-month-old puppy?")}
              className="text-[11px] px-2.5 py-1 bg-surface dark:bg-surface-secondary border border-border/10 hover:border-teal/50 dark:hover:border-teal-light/50 text-navy-light dark:text-navy-light rounded-lg transition-all"
            >
              Puppy food (3m)
            </button>
            <button
              onClick={() => handleSendMessage("My dog is vomiting. Is it urgent?")}
              className="text-[11px] px-2.5 py-1 bg-surface dark:bg-surface-secondary border border-border/10 hover:border-teal/50 dark:hover:border-teal-light/50 text-navy-light dark:text-navy-light rounded-lg transition-all"
            >
              Dog vomiting?
            </button>
          </div>

          {/* Input Box */}
          <form onSubmit={handleFormSubmit} className="p-3 bg-surface dark:bg-surface-secondary border-t border-border/10 flex items-center space-x-2">
            <input
              type="text"
              placeholder="Ask about pet care..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 px-4 py-2.5 bg-surface-secondary dark:bg-cream-dark rounded-xl border border-border/10 focus:border-teal/50 focus:outline-none dark:focus:border-teal-light/50 text-sm"
              id="ai-chat-input"
            />
            <button
              type="submit"
              className="p-2.5 bg-teal dark:bg-teal-light text-white rounded-xl hover:bg-teal-dark dark:hover:bg-teal active:scale-95 transition-all"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
