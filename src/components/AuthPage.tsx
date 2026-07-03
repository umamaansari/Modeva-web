import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, ArrowRight, Sparkles, User, Mail, Lock, ChevronLeft } from "lucide-react";
import { useAppContext } from "../hooks/AppContext";

export const AuthPage: React.FC = () => {
  const { login, setView } = useAppContext();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Form fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setSuccess(true);
      setTimeout(() => {
        const tier = mode === "signup" ? "Nouveau Atelier Member" : "Victoire Elite Client";
        const name = mode === "signup" && fullName ? fullName : "Countess de Modeva";
        login(name, tier);
      }, 800);
    }, 1400);
  };

  return (
    <div className="min-h-screen bg-luxury-black flex flex-col items-center justify-center relative overflow-hidden px-4 py-16">
      {/* Ambient background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[180px] opacity-10"
          style={{ background: "radial-gradient(circle, #AC571A 0%, transparent 70%)" }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-[150px] opacity-8"
          style={{ background: "radial-gradient(circle, #D48347 0%, transparent 70%)" }} />
      </div>

      {/* Back to store */}
      <motion.button
        className="absolute top-8 left-6 sm:left-10 flex items-center space-x-2 text-zinc-500 hover:text-luxury-gold transition-colors duration-300 z-10"
        onClick={() => setView("home")}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
      >
        <ChevronLeft className="w-4 h-4" />
        <span className="text-xs tracking-widest uppercase font-light">Return to Boutique</span>
      </motion.button>

      {/* Brand Identity */}
      <motion.div
        className="text-center mb-10 relative z-10"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="flex items-center justify-center space-x-2 text-luxury-gold mb-2">
          <Sparkles className="w-4 h-4" />
          <span className="text-[10px] tracking-luxury uppercase font-semibold">Private Atelier Access</span>
          <Sparkles className="w-4 h-4" />
        </div>
        <h1 className="text-4xl sm:text-5xl font-serif tracking-cinematic text-white">MODEVA</h1>
        <p className="text-[11px] text-zinc-500 tracking-widest uppercase font-light mt-1.5">
          Haute Couture | Members Portal
        </p>
      </motion.div>

      {/* Auth Card */}
      <motion.div
        className="relative z-10 w-full max-w-md"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
      >
        <div className="bg-luxury-dark/80 border border-luxury-gold/20 rounded-2xl overflow-hidden shadow-2xl"
          style={{ boxShadow: "0 0 60px rgba(172,87,26,0.08)" }}>

          {/* Tab Toggle */}
          <div className="flex border-b border-zinc-800/80">
            {(["signin", "signup"] as const).map((tab) => (
              <button
                key={tab}
                id={`auth-tab-${tab}`}
                className={`flex-1 py-4 text-xs tracking-luxury uppercase font-semibold transition-all duration-300 relative ${
                  mode === tab ? "text-luxury-gold" : "text-zinc-500 hover:text-zinc-300"
                }`}
                onClick={() => setMode(tab)}
              >
                {tab === "signin" ? "Sign In" : "Create Account"}
                {mode === tab && (
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-05 bg-luxury-gold"
                    layoutId="authTabLine"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Form Body */}
          <div className="p-8">
            <AnimatePresence mode="wait">
              <motion.form
                key={mode}
                onSubmit={handleSubmit}
                className="space-y-5"
                initial={{ opacity: 0, x: mode === "signup" ? 30 : -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: mode === "signup" ? -30 : 30 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
              >
                {/* Heading */}
                <div className="mb-6">
                  <h2 className="text-xl font-serif text-white tracking-wide">
                    {mode === "signin" ? "Welcome Back" : "Join the Atelier"}
                  </h2>
                  <p className="text-[11px] text-zinc-500 font-light mt-1 tracking-wider">
                    {mode === "signin"
                      ? "Sign in to access your private couture archive."
                      : "Create your exclusive Modeva membership account."}
                  </p>
                </div>

                {/* Full Name (Signup only) */}
                {mode === "signup" && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] tracking-widest uppercase text-zinc-400 font-medium">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                      <input
                        type="text"
                        id="signup-name"
                        placeholder="Your distinguished name"
                        className="w-full bg-luxury-black/60 border border-zinc-800 focus:border-luxury-gold/60 text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none transition-colors duration-300 placeholder-zinc-600"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                )}

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-[10px] tracking-widest uppercase text-zinc-400 font-medium">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                    <input
                      type="email"
                      id="auth-email"
                      placeholder="your@email.com"
                      className="w-full bg-luxury-black/60 border border-zinc-800 focus:border-luxury-gold/60 text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none transition-colors duration-300 placeholder-zinc-600"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                  <label className="text-[10px] tracking-widest uppercase text-zinc-400 font-medium">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                    <input
                      type={showPassword ? "text" : "password"}
                      id="auth-password"
                      placeholder="••••••••••"
                      className="w-full bg-luxury-black/60 border border-zinc-800 focus:border-luxury-gold/60 text-white text-sm pl-10 pr-10 py-3 rounded-lg focus:outline-none transition-colors duration-300 placeholder-zinc-600"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-300 transition-colors"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password (Signup only) */}
                {mode === "signup" && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] tracking-widest uppercase text-zinc-400 font-medium">Confirm Password</label>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                      <input
                        type={showPassword ? "text" : "password"}
                        id="signup-confirm-password"
                        placeholder="••••••••••"
                        className="w-full bg-luxury-black/60 border border-zinc-800 focus:border-luxury-gold/60 text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none transition-colors duration-300 placeholder-zinc-600"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                )}

                {/* Forgot Password */}
                {mode === "signin" && (
                  <div className="text-right">
                    <button type="button" className="text-[10px] text-zinc-500 hover:text-luxury-gold tracking-wider uppercase transition-colors">
                      Forgot Password?
                    </button>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  id="auth-submit-btn"
                  disabled={isLoading || success}
                  className="w-full mt-2 bg-luxury-gold hover:bg-luxury-gold-light disabled:opacity-70 text-white py-3.5 rounded-lg flex items-center justify-center space-x-2.5 text-xs font-semibold tracking-luxury uppercase transition-all duration-300"
                  style={{ boxShadow: "0 0 20px rgba(172,87,26,0.25)" }}
                >
                  {success ? (
                    <>
                      <Sparkles className="w-4 h-4 animate-spin" />
                      <span>Entering Atelier...</span>
                    </>
                  ) : isLoading ? (
                    <div className="flex space-x-1.5">
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  ) : (
                    <>
                      <span>{mode === "signin" ? "Enter the Atelier" : "Create Membership"}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                {/* Switch Mode */}
                <p className="text-center text-[11px] text-zinc-600 font-light pt-1">
                  {mode === "signin" ? "New to Modeva?" : "Already a member?"}{" "}
                  <button
                    type="button"
                    className="text-luxury-gold hover:text-luxury-gold-light font-semibold tracking-wide transition-colors"
                    onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
                  >
                    {mode === "signin" ? "Create an account" : "Sign in"}
                  </button>
                </p>
              </motion.form>
            </AnimatePresence>
          </div>
        </div>

        {/* Trust badges */}
        <div className="flex items-center justify-center space-x-6 mt-6 text-[9px] tracking-widest uppercase text-zinc-600 font-light">
          <span>Secure & Encrypted</span>
          <span className="text-luxury-gold/30">|</span>
          <span>White Glove Privacy</span>
          <span className="text-luxury-gold/30">|</span>
          <span>Member Benefits</span>
        </div>
      </motion.div>
    </div>
  );
};
