import React, { useState } from "react";
import { ChevronLeft, ShieldCheck, CreditCard, MapPin } from "lucide-react";
import { useAppContext } from "../hooks/AppContext";

export const CheckoutPage: React.FC = () => {
  const { cart, triggerCheckout, setView } = useAppContext();
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const tax = subtotal * 0.08; // 8% luxury tax
  const total = subtotal + tax;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      triggerCheckout();
      setView("dashboard");
    }, 2000);
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-luxury-black flex flex-col items-center justify-center text-center px-4 py-16">
        <h1 className="text-3xl font-serif text-white tracking-wide mb-4">Your Atelier Cart is Empty</h1>
        <p className="text-zinc-400 text-sm mb-8 max-w-md">Return to the boutique to add exclusive Modeva pieces to your collection.</p>
        <button
          onClick={() => setView("home")}
          className="bg-luxury-gold text-white px-8 py-3 rounded-lg text-xs tracking-widest uppercase font-semibold hover:bg-luxury-gold-light transition-colors"
        >
          Return to Boutique
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-luxury-black pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-10 border-b border-zinc-900 pb-6">
          <button
            onClick={() => setView("home")}
            className="p-2 rounded-full border border-zinc-800 text-zinc-400 hover:text-white hover:border-luxury-gold transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-3xl font-serif tracking-cinematic text-white">Secure Checkout</h1>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1">Encrypted • White Glove Service</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Form Section */}
          <div className="lg:col-span-7 space-y-8">
            <form id="checkout-form" onSubmit={handleCheckout}>
              {/* Shipping Information */}
              <div className="bg-luxury-dark/40 border border-zinc-900 rounded-2xl p-6 sm:p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-10">
                  <MapPin className="w-24 h-24 text-luxury-gold" />
                </div>
                <h2 className="text-lg font-serif text-white tracking-wide mb-6 flex items-center space-x-3">
                  <span className="w-6 h-6 rounded-full bg-luxury-gold/20 text-luxury-gold flex items-center justify-center text-xs font-bold border border-luxury-gold/50">1</span>
                  <span>Shipping Destination</span>
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 relative z-10">
                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="text-[10px] tracking-widest uppercase text-zinc-400 font-medium">Full Name</label>
                    <input type="text" required className="w-full bg-luxury-black/60 border border-zinc-800 focus:border-luxury-gold/60 text-white text-sm px-4 py-3 rounded-lg focus:outline-none transition-colors" placeholder="Countess de Modeva" />
                  </div>
                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="text-[10px] tracking-widest uppercase text-zinc-400 font-medium">Address Line 1</label>
                    <input type="text" required className="w-full bg-luxury-black/60 border border-zinc-800 focus:border-luxury-gold/60 text-white text-sm px-4 py-3 rounded-lg focus:outline-none transition-colors" placeholder="123 Avenue des Champs-Élysées" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] tracking-widest uppercase text-zinc-400 font-medium">City</label>
                    <input type="text" required className="w-full bg-luxury-black/60 border border-zinc-800 focus:border-luxury-gold/60 text-white text-sm px-4 py-3 rounded-lg focus:outline-none transition-colors" placeholder="Paris" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] tracking-widest uppercase text-zinc-400 font-medium">Postal Code</label>
                    <input type="text" required className="w-full bg-luxury-black/60 border border-zinc-800 focus:border-luxury-gold/60 text-white text-sm px-4 py-3 rounded-lg focus:outline-none transition-colors" placeholder="75008" />
                  </div>
                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="text-[10px] tracking-widest uppercase text-zinc-400 font-medium">Country</label>
                    <select className="w-full bg-luxury-black/60 border border-zinc-800 focus:border-luxury-gold/60 text-white text-sm px-4 py-3 rounded-lg focus:outline-none transition-colors appearance-none">
                      <option value="FR">France</option>
                      <option value="US">United States</option>
                      <option value="UK">United Kingdom</option>
                      <option value="IT">Italy</option>
                      <option value="JP">Japan</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Delivery Method */}
              <div className="bg-luxury-dark/40 border border-zinc-900 rounded-2xl p-6 sm:p-8 mt-8">
                <h2 className="text-lg font-serif text-white tracking-wide mb-6 flex items-center space-x-3">
                  <span className="w-6 h-6 rounded-full bg-luxury-gold/20 text-luxury-gold flex items-center justify-center text-xs font-bold border border-luxury-gold/50">2</span>
                  <span>Delivery Method</span>
                </h2>
                
                <div className="space-y-4">
                  <label className="flex items-center justify-between p-4 rounded-xl border border-luxury-gold bg-luxury-gold/5 cursor-pointer transition-colors relative overflow-hidden">
                    <div className="flex items-center space-x-4 z-10">
                      <div className="w-5 h-5 rounded-full border-2 border-luxury-gold flex items-center justify-center">
                        <div className="w-2.5 h-2.5 bg-luxury-gold rounded-full" />
                      </div>
                      <div>
                        <p className="text-sm text-white font-medium">White Glove Private Courier</p>
                        <p className="text-[10px] text-zinc-400 mt-0.5">Hand-delivered by Modeva staff in a temperature-controlled vehicle.</p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-luxury-gold z-10">Complimentary</span>
                  </label>
                </div>
              </div>

              {/* Payment Information */}
              <div className="bg-luxury-dark/40 border border-zinc-900 rounded-2xl p-6 sm:p-8 mt-8 relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-6 opacity-10">
                  <CreditCard className="w-24 h-24 text-luxury-gold" />
                </div>
                <h2 className="text-lg font-serif text-white tracking-wide mb-6 flex items-center space-x-3">
                  <span className="w-6 h-6 rounded-full bg-luxury-gold/20 text-luxury-gold flex items-center justify-center text-xs font-bold border border-luxury-gold/50">3</span>
                  <span>Payment Details</span>
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 relative z-10">
                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="text-[10px] tracking-widest uppercase text-zinc-400 font-medium">Cardholder Name</label>
                    <input type="text" required className="w-full bg-luxury-black/60 border border-zinc-800 focus:border-luxury-gold/60 text-white text-sm px-4 py-3 rounded-lg focus:outline-none transition-colors" placeholder="Name exactly as it appears on card" />
                  </div>
                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="text-[10px] tracking-widest uppercase text-zinc-400 font-medium">Card Number</label>
                    <div className="relative">
                      <input type="text" required className="w-full bg-luxury-black/60 border border-zinc-800 focus:border-luxury-gold/60 text-white text-sm px-4 py-3 rounded-lg focus:outline-none transition-colors tracking-widest" placeholder="•••• •••• •••• ••••" />
                      <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] tracking-widest uppercase text-zinc-400 font-medium">Expiration</label>
                    <input type="text" required className="w-full bg-luxury-black/60 border border-zinc-800 focus:border-luxury-gold/60 text-white text-sm px-4 py-3 rounded-lg focus:outline-none transition-colors" placeholder="MM/YY" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] tracking-widest uppercase text-zinc-400 font-medium">Security Code</label>
                    <input type="password" required className="w-full bg-luxury-black/60 border border-zinc-800 focus:border-luxury-gold/60 text-white text-sm px-4 py-3 rounded-lg focus:outline-none transition-colors" placeholder="CVC" />
                  </div>
                </div>
              </div>

              {/* Mobile Order Button (hidden on lg) */}
              <div className="mt-8 lg:hidden">
                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full bg-luxury-gold hover:bg-luxury-gold-light text-white py-4 rounded-xl font-semibold tracking-widest uppercase text-xs flex items-center justify-center space-x-3 transition-all disabled:opacity-70"
                  style={{ boxShadow: "0 0 30px rgba(172,87,26,0.2)" }}
                >
                  {isProcessing ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Processing Order...</span>
                    </div>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Confirm Order • ${total.toLocaleString()}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 bg-luxury-dark/80 backdrop-blur-md border border-zinc-900 rounded-2xl p-6 sm:p-8 shadow-2xl">
              <h3 className="text-lg font-serif text-white tracking-wide border-b border-zinc-800 pb-4 mb-6">Order Summary</h3>
              
              <div className="space-y-5 max-h-[40vh] overflow-y-auto scrollbar-thin pr-2 mb-6">
                {cart.map(item => (
                  <div key={item.product.id} className="flex space-x-4">
                    <div className="relative">
                      <img src={item.product.image} alt={item.product.name} className="w-16 h-20 object-cover rounded-lg border border-zinc-800" />
                      <span className="absolute -top-2 -right-2 bg-luxury-gold text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-luxury-black">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="text-[9px] text-zinc-500 uppercase tracking-widest">{item.product.category}</p>
                      <h4 className="text-sm text-white line-clamp-2 mt-0.5">{item.product.name}</h4>
                      <p className="text-sm font-semibold text-luxury-gold mt-1">${(item.product.price * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-zinc-800 pt-6 space-y-4">
                <div className="flex justify-between text-sm text-zinc-400">
                  <span>Subtotal</span>
                  <span className="text-white">${subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-zinc-400">
                  <span>White Glove Delivery</span>
                  <span className="text-luxury-gold">Complimentary</span>
                </div>
                <div className="flex justify-between text-sm text-zinc-400">
                  <span>Taxes & Duties</span>
                  <span className="text-white">${tax.toLocaleString()}</span>
                </div>
                
                <div className="pt-4 border-t border-zinc-800 flex justify-between items-end">
                  <span className="text-base text-zinc-300 font-medium">Total</span>
                  <span className="text-2xl font-serif text-white">${total.toLocaleString()}</span>
                </div>
              </div>

              {/* Desktop Order Button */}
              <div className="mt-8 hidden lg:block">
                <button
                  type="submit"
                  form="checkout-form"
                  disabled={isProcessing}
                  className="w-full bg-luxury-gold hover:bg-luxury-gold-light text-white py-4 rounded-xl font-semibold tracking-widest uppercase text-xs flex items-center justify-center space-x-3 transition-all disabled:opacity-70"
                  style={{ boxShadow: "0 0 30px rgba(172,87,26,0.2)" }}
                >
                  {isProcessing ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Processing Order...</span>
                    </div>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Confirm Order • ${total.toLocaleString()}</span>
                    </>
                  )}
                </button>
              </div>
              
              <div className="mt-6 flex items-center justify-center space-x-4 text-[9px] uppercase tracking-widest text-zinc-500">
                <span className="flex items-center space-x-1">
                  <ShieldCheck className="w-3 h-3 text-luxury-gold" />
                  <span>Secure Payment</span>
                </span>
                <span className="text-zinc-800">|</span>
                <span>Authenticity Guaranteed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
