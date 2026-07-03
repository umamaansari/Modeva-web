import React, { useState } from "react";
import { Send, Sparkles } from "lucide-react";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="w-full bg-luxury-black border-t border-luxury-gold/15 text-zinc-400 py-16 px-4 sm:px-6 lg:px-8 mt-20 relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Brand Column */}
        <div className="space-y-4">
          <span className="text-2xl font-serif tracking-cinematic text-white">MODEVA</span>
          <p className="text-xs font-light leading-relaxed text-zinc-500">
            A futuristic vision of haute couture. Modeva weaves artificial intelligence and artisanal luxury into bespoke tailoring and timeless silhouettes.
          </p>
          <div className="flex space-x-4 text-zinc-500 pt-2">
            <a href="#" className="hover:text-luxury-gold transition-colors duration-300">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="#" className="hover:text-luxury-gold transition-colors duration-300">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
              </svg>
            </a>
            <a href="#" className="hover:text-luxury-gold transition-colors duration-300">
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h4 className="text-xs font-semibold tracking-luxury uppercase text-white mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-xs font-light">
            <li><a href="#" className="hover:text-luxury-gold transition-colors duration-350">Home Collection</a></li>
            <li><a href="#" className="hover:text-luxury-gold transition-colors duration-350">Couture Showroom</a></li>
            <li><a href="#" className="hover:text-luxury-gold transition-colors duration-350">Seasonal Lookbooks</a></li>
            <li><a href="#" className="hover:text-luxury-gold transition-colors duration-350">AI Tailoring Studio</a></li>
            <li><a href="#" className="hover:text-luxury-gold transition-colors duration-350">House Archive</a></li>
          </ul>
        </div>

        {/* Client Services Column */}
        <div>
          <h4 className="text-xs font-semibold tracking-luxury uppercase text-white mb-4">Customer Care</h4>
          <ul className="space-y-2.5 text-xs font-light">
            <li><a href="#" className="hover:text-luxury-gold transition-colors duration-350">Complimentary Shipping</a></li>
            <li><a href="#" className="hover:text-luxury-gold transition-colors duration-350">Returns & Exchanges</a></li>
            <li><a href="#" className="hover:text-luxury-gold transition-colors duration-350">Atelier Consultations</a></li>
            <li><a href="#" className="hover:text-luxury-gold transition-colors duration-350">Size Guide & Adjustments</a></li>
            <li><a href="#" className="hover:text-luxury-gold transition-colors duration-350">FAQ & House Support</a></li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="space-y-4">
          <h4 className="text-xs font-semibold tracking-luxury uppercase text-white mb-4">Newsletter</h4>
          <p className="text-xs font-light text-zinc-500 leading-relaxed">
            Subscribe to receive invitation-only access to new drops, digital runways, and seasonal events.
          </p>

          <form onSubmit={handleSubscribe} className="relative mt-2">
            <input
              type="email"
              placeholder="Your email address..."
              className="w-full bg-transparent border-b border-zinc-800 focus:border-luxury-gold text-xs py-2 px-1 text-white focus:outline-none transition-colors duration-300 placeholder-zinc-650"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button
              type="submit"
              className="absolute right-1 bottom-2 text-zinc-500 hover:text-luxury-gold transition-colors duration-300"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {subscribed && (
            <div className="flex items-center space-x-1 text-[10px] text-luxury-gold mt-1.5 animate-pulse">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="font-semibold uppercase tracking-wider">A confirmation has been sent</span>
            </div>
          )}
        </div>
      </div>

      {/* Copyright block */}
      <div className="max-w-7xl mx-auto border-t border-zinc-900 mt-16 pt-8 flex flex-col sm:flex-row items-center justify-between text-[10px] font-light text-zinc-600">
        <p>© 2026 MODEVA Inc. All rights reserved. Created Me Idea with Paris Style Guild.</p>
        <div className="flex space-x-6 mt-4 sm:mt-0">
          <a href="#" className="hover:text-luxury-gold transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-luxury-gold transition-colors">Terms of Atelier Service</a>
        </div>
      </div>
    </footer>
  );
};
