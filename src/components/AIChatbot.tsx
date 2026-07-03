import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles, ShoppingBag } from "lucide-react";
import { useAppContext } from "../hooks/AppContext";
import { getAIChatResponse } from "../ai/aiEngine";
import type { Product } from "../services/products";

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  products?: Product[];
}

export const AIChatbot: React.FC = () => {
  const { isChatOpen, setIsChatOpen, addToCart } = useAppContext();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "ai",
      text: "Greetings. I am your Modeva AI Concierge. How may I assist you with your wardrobe selections, fabric sourcing, or styling needs today?"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // Simulate luxury brand personalized concierge delay
    setTimeout(() => {
      const response = getAIChatResponse(text, []);
      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: response.text,
        products: response.recommendedProducts
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1200);
  };

  const quickPrompts = [
    "Summer Galas & Soirées",
    "Tailored Cashmere Suits",
    "Signature Leather Bags",
    "Complimentary Delivery"
  ];

  return (
    <>
      {/* Floating Chat Button */}
      <motion.button
        id="chatbot-trigger-btn"
        className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-luxury-black border border-luxury-gold shadow-gold-glow flex items-center justify-center text-luxury-gold group hover:bg-luxury-gold hover:text-white transition-colors duration-300"
        onClick={() => setIsChatOpen(!isChatOpen)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <MessageSquare className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-500 ease-out whitespace-nowrap text-xs font-semibold tracking-luxury uppercase">
          AI Stylist
        </span>
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-luxury-gold opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-luxury-gold"></span>
        </span>
      </motion.button>

      {/* Drawer */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            id="chatbot-drawer"
            className="fixed inset-y-0 right-0 z-50 w-full sm:w-[440px] glass-drawer border-l border-luxury-gold/20 flex flex-col justify-between shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            {/* Header */}
            <div className="p-5 border-b border-luxury-gold/15 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-full bg-luxury-gold/10 text-luxury-gold">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold tracking-luxury uppercase text-white">Modeva AI Concierge</h3>
                  <div className="flex items-center space-x-1.5 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="text-[10px] text-zinc-400 tracking-wider uppercase font-light">Active Style House</span>
                  </div>
                </div>
              </div>
              <button
                id="chatbot-close-btn"
                className="text-zinc-400 hover:text-white transition-colors p-1"
                onClick={() => setIsChatOpen(false)}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-thin">
              {messages.map(msg => (
                <div key={msg.id} className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}>
                  <span className="text-[9px] text-zinc-500 tracking-widest uppercase mb-1.5">
                    {msg.sender === "user" ? "Guest Client" : "AI Stylist"}
                  </span>
                  
                  <div className={`p-4 max-w-[85%] text-sm leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-luxury-gold/10 border border-luxury-gold/30 text-white rounded-l-2xl rounded-tr-sm"
                      : "bg-luxury-dark/80 border border-zinc-800 text-zinc-200 rounded-r-2xl rounded-tl-sm"
                  }`}>
                    {msg.text}
                  </div>

                  {/* Inline recommended products */}
                  {msg.products && msg.products.length > 0 && (
                    <div className="mt-3 w-full max-w-[90%] space-y-2">
                      <p className="text-[10px] text-luxury-gold font-medium tracking-widest uppercase mb-1">Recommended Wardrobe Additions:</p>
                      {msg.products.map(p => (
                        <div key={p.id} className="flex p-2.5 rounded-lg bg-luxury-black/90 border border-luxury-gold/15 items-center justify-between group hover:border-luxury-gold/45 transition-all duration-300">
                          <div className="flex items-center space-x-3">
                            <img src={p.image} alt={p.name} className="w-12 h-12 object-cover rounded-md border border-zinc-800" />
                            <div>
                              <p className="text-xs font-medium text-white truncate max-w-[160px]">{p.name}</p>
                              <p className="text-[10px] text-luxury-gold font-semibold mt-0.5">${p.price.toLocaleString()}</p>
                            </div>
                          </div>
                          <button
                            className="p-2 rounded-full border border-luxury-gold/30 text-luxury-gold hover:bg-luxury-gold hover:text-white transition-all duration-300"
                            onClick={() => addToCart(p, 1)}
                            title="Add to Cart"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex flex-col items-start">
                  <span className="text-[9px] text-zinc-500 tracking-widest uppercase mb-1">AI Stylist</span>
                  <div className="flex space-x-1.5 p-4 rounded-r-2xl rounded-tl-sm bg-luxury-dark/80 border border-zinc-800">
                    <span className="w-2 h-2 rounded-full bg-luxury-gold animate-bounce" style={{ animationDelay: "0ms" }}></span>
                    <span className="w-2 h-2 rounded-full bg-luxury-gold animate-bounce" style={{ animationDelay: "150ms" }}></span>
                    <span className="w-2 h-2 rounded-full bg-luxury-gold animate-bounce" style={{ animationDelay: "300ms" }}></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts Panel */}
            <div className="px-5 py-2 border-t border-luxury-gold/10 flex flex-wrap gap-2 bg-luxury-black/40">
              {quickPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  className="text-[10px] tracking-wider font-light uppercase px-2.5 py-1 rounded-full border border-zinc-800 hover:border-luxury-gold text-zinc-400 hover:text-white transition-colors duration-300"
                  onClick={() => handleSendMessage(`Tell me about your ${prompt}`)}
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Message Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputValue);
              }}
              className="p-5 border-t border-luxury-gold/15 bg-luxury-black/90 flex items-center space-x-3"
            >
              <input
                type="text"
                placeholder="Ask the Modeva AI Stylist..."
                className="flex-1 bg-luxury-dark/80 text-sm text-white px-4 py-3 rounded-lg border border-zinc-800 focus:outline-none focus:border-luxury-gold/60 focus:ring-0 placeholder-zinc-500 transition-colors"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button
                type="submit"
                id="chatbot-send-btn"
                className="p-3 bg-luxury-gold text-white rounded-lg hover:bg-luxury-gold-light transition-colors duration-300"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
