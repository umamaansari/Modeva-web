import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PROMO_MESSAGES = [
  "Free Luxury Shipping Worldwide",
  "Exclusive Summer Collection 2026",
  "Luxury Fashion Redefined",
  "Limited Edition Arrivals"
];

export const PromotionalBar: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(prev => (prev + 1) % PROMO_MESSAGES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full bg-luxury-black border-b border-luxury-gold/30 h-9 flex items-center justify-center relative overflow-hidden z-40 px-4">
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          className="text-[10px] md:text-xs text-luxury-gold font-light tracking-luxury uppercase select-none text-center"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {PROMO_MESSAGES[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
};
