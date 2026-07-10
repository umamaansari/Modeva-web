import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AppProvider, useAppContext } from "./hooks/AppContext";
import { PromotionalBar } from "./sections/PromotionalBar";
import { Navbar } from "./sections/Navbar";
import { Hero } from "./sections/Hero";
import { CategoriesSlider } from "./sections/CategoriesSlider";
import { ProductShowcase } from "./sections/ProductShowcase";
import { Gallery } from "./sections/Gallery";
import { Footer } from "./sections/Footer";
import { AIChatbot } from "./components/AIChatbot";
import { CartDrawer } from "./components/CartDrawer";
import { WishlistDrawer } from "./components/WishlistDrawer";
import { QuickViewModal } from "./components/QuickViewModal";
import { AuthPage } from "./components/AuthPage";
import { DashboardPage } from "./components/DashboardPage";
import { CheckoutPage } from "./components/CheckoutPage";
import type { Product } from "./services/products";

// Custom cursor component
const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [ringPosition, setRingPosition] = useState({ x: -100, y: -100 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      // Delay ring position slightly for luxury follow lag
      setTimeout(() => {
        setRingPosition({ x: e.clientX, y: e.clientY });
      }, 50);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a") ||
        target.classList.contains("cursor-pointer")
      ) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <>
      <div
        className="custom-cursor-dot"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: hovered ? "8px" : "6px",
          height: hovered ? "8px" : "6px",
          backgroundColor: hovered ? "#D48347" : "#AC571A"
        }}
      />
      <div
        className="custom-cursor-ring"
        style={{
          left: `${ringPosition.x}px`,
          top: `${ringPosition.y}px`,
          transform: `translate(-50%, -50%) scale(${hovered ? 1.5 : 1})`,
          borderColor: hovered ? "#D48347" : "rgba(172, 87, 26, 0.5)",
          boxShadow: hovered ? "0 0 10px rgba(172, 87, 26, 0.3)" : "none"
        }}
      />
    </>
  );
};

// Loading Screen Component
const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 bg-luxury-black z-50 flex flex-col items-center justify-center space-y-4"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <div className="overflow-hidden flex flex-col items-center">
        <motion.h1
          className="text-4xl sm:text-6xl font-serif tracking-cinematic text-white"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          MODEVA
        </motion.h1>
        <motion.p
          className="text-[9px] tracking-widest text-luxury-gold uppercase mt-2 font-light"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          Haute Couture AI Concierge
        </motion.p>
      </div>
      
      {/* Elegantly thin loader bar */}
      <div className="w-32 h-[1px] bg-zinc-800 relative overflow-hidden mt-6">
        <motion.div
          className="absolute h-full bg-luxury-gold"
          initial={{ left: "-100%", width: "100%" }}
          animate={{ left: "100%" }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        />
      </div>
    </motion.div>
  );
};

// Scroll Progress Indicator Component
const ScrollProgress: React.FC = () => {
  const [scrollWidth, setScrollWidth] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const scrolled = (window.scrollY / totalScroll) * 100;
        setScrollWidth(scrolled);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 h-[2.5px] bg-luxury-gold z-50 transition-all duration-75"
      style={{ width: `${scrollWidth}%` }}
    />
  );
};

const AppContent: React.FC = () => {
  const { view } = useAppContext();
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleSelectCategory = (category: string) => {
    setActiveCategory(category);
    const showcaseSection = document.getElementById("showcase");
    if (showcaseSection) {
      showcaseSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Shared inline page transition props (avoids Framer Motion `ease: string` type conflict)
  const pageIn = { opacity: 1, y: 0 };
  const pageOut = { opacity: 0, y: -16 };
  const pageInit = { opacity: 0, y: 24 };

  return (
    <>
      {/* Loading Screen overlays on top */}
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <div className="min-h-screen bg-luxury-black relative text-white">
          {/* Always-on global elements */}
          <ScrollProgress />
          <CustomCursor />
          <CartDrawer />
          <WishlistDrawer />
          <AIChatbot />
          <QuickViewModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />

          {/* Page Views with animated transitions */}
          <AnimatePresence mode="wait">
            {view === "auth" && (
              <motion.div key="auth"
                initial={pageInit} animate={pageIn} exit={pageOut}
                transition={{ duration: 0.45 }}
              >
                <AuthPage />
              </motion.div>
            )}

            {view === "dashboard" && (
              <motion.div key="dashboard"
                initial={pageInit} animate={pageIn} exit={pageOut}
                transition={{ duration: 0.45 }}
              >
                <DashboardPage />
              </motion.div>
            )}

            {view === "checkout" && (
              <motion.div key="checkout"
                initial={pageInit} animate={pageIn} exit={pageOut}
                transition={{ duration: 0.45 }}
              >
                <CheckoutPage />
              </motion.div>
            )}

            {view === "home" && (
              <motion.div key="home"
                initial={pageInit} animate={pageIn} exit={pageOut}
                transition={{ duration: 0.45 }}
              >
                <PromotionalBar />
                <Navbar
                  onSelectCategory={handleSelectCategory}
                  onSelectProduct={setSelectedProduct}
                />
                <Hero />
                <CategoriesSlider
                  onSelectCategory={handleSelectCategory}
                  activeCategory={activeCategory}
                />
                <ProductShowcase
                  onQuickView={setSelectedProduct}
                  activeCategory={activeCategory}
                  onSelectCategory={setActiveCategory}
                />
                <Gallery />
                <Footer />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
