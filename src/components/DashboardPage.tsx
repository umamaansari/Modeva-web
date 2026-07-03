import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  User, Package, Calendar, Sparkles, LogOut, ChevronRight,
  Star, CheckCircle, Clock, Truck, ShoppingBag, Heart,
  Ruler, Settings, Home
} from "lucide-react";
import { useAppContext } from "../hooks/AppContext";
import { PRODUCTS } from "../services/products";

type DashTab = "overview" | "orders" | "tailoring" | "lookbook" | "appointments";

const MOCK_ORDERS = [
  { id: "MOD-20261", name: "Embellished Organza Evening Gown", status: "delivered", date: "Jun 18, 2026", price: 3200, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=120&q=80" },
  { id: "MOD-20255", name: "Modeva Signature Leather Bag", status: "shipped", date: "Jun 28, 2026", price: 2400, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=120&q=80" },
  { id: "MOD-20249", name: "Double-Breasted Cashmere Suit", status: "processing", date: "Jul 1, 2026", price: 4500, image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=120&q=80" },
];

const MOCK_APPOINTMENTS = [
  { id: 1, type: "Private Styling Session", date: "July 8, 2026", time: "11:00 AM", stylist: "Me.Umama Ansari", location: "Paris Atelier", status: "confirmed" },
  { id: 2, type: "Bespoke Fitting", date: "July 15, 2026", time: "2:30 PM", stylist: "Sig. Lorenzo Ferri", location: "Milan Studio", status: "pending" },
];

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
  const config = {
    delivered: { icon: CheckCircle, color: "text-green-400 bg-green-400/10 border-green-400/30", label: "Delivered" },
    shipped: { icon: Truck, color: "text-blue-400 bg-blue-400/10 border-blue-400/30", label: "Shipped" },
    processing: { icon: Clock, color: "text-luxury-gold bg-luxury-gold/10 border-luxury-gold/30", label: "Processing" },
  }[status] || { icon: Clock, color: "text-zinc-400 bg-zinc-400/10 border-zinc-400/30", label: status };

  const Icon = config.icon;
  return (
    <span className={`inline-flex items-center space-x-1.5 text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full border ${config.color}`}>
      <Icon className="w-3 h-3" />
      <span>{config.label}</span>
    </span>
  );
};

export const DashboardPage: React.FC = () => {
  const { user, logout, setView, cart, wishlist, addToCart } = useAppContext();
  const [activeTab, setActiveTab] = useState<DashTab>("overview");
  const [measurements, setMeasurements] = useState({
    height: "168", chest: "88", waist: "68", hips: "92", shoulder: "38"
  });
  const [measureSaved, setMeasureSaved] = useState(false);

  const handleSaveMeasurements = () => {
    setMeasureSaved(true);
    setTimeout(() => setMeasureSaved(false), 3000);
  };

  const aiLookbook = PRODUCTS.filter(p =>
    p.category === "LUXURY PRET" || p.category === "NEW ARRIVAL"
  ).slice(0, 4);

  const tabs: { id: DashTab; label: string; icon: React.FC<any> }[] = [
    { id: "overview", label: "Overview", icon: Home },
    { id: "orders", label: "Orders", icon: Package },
    { id: "appointments", label: "Bookings", icon: Calendar },
    { id: "tailoring", label: "AI Tailoring", icon: Ruler },
    { id: "lookbook", label: "Lookbook", icon: Sparkles },
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.5 } }),
  };

  return (
    <div className="min-h-screen bg-luxury-black text-white">
      {/* Top Dashboard Header */}
      <header className="glass-navbar sticky top-0 z-30 px-4 sm:px-8 h-16 flex items-center justify-between">
        <button
          className="text-xl font-serif tracking-cinematic text-white hover:text-luxury-gold transition-colors duration-300"
          onClick={() => setView("home")}
        >
          MODEVA
        </button>
        <div className="flex items-center space-x-4">
          <span className="hidden sm:block text-[10px] tracking-widest uppercase text-luxury-gold font-semibold">{user?.tier}</span>
          <button
            id="dashboard-logout-btn"
            onClick={logout}
            className="flex items-center space-x-2 text-zinc-400 hover:text-white transition-colors text-xs tracking-wider uppercase font-light border border-zinc-800 hover:border-luxury-gold/50 px-3 py-1.5 rounded-lg"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:block">Sign Out</span>
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Profile Hero Banner */}
        <motion.div
          className="relative rounded-2xl overflow-hidden mb-10 p-8 sm:p-10 border border-luxury-gold/20"
          style={{ background: "linear-gradient(135deg, #121212 0%, #1a1008 50%, #0B0B0B 100%)" }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {/* Background glow */}
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full blur-[120px] opacity-15 pointer-events-none"
            style={{ background: "radial-gradient(circle, #AC571A 0%, transparent 70%)" }} />

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-6 sm:space-y-0 relative z-10">
            <div className="flex items-center space-x-5">
              {/* Avatar */}
              <div className="w-16 h-16 rounded-full border-2 border-luxury-gold/60 bg-luxury-gold/10 flex items-center justify-center text-luxury-gold shadow-gold-glow">
                <User className="w-7 h-7" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-serif tracking-wide text-white">{user?.name}</h1>
                <div className="flex items-center space-x-2 mt-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-luxury-gold" />
                  <span className="text-[11px] tracking-widest uppercase text-luxury-gold font-semibold">{user?.tier}</span>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex items-center space-x-6">
              {[
                { label: "Orders", value: MOCK_ORDERS.length, icon: Package },
                { label: "Wishlist", value: wishlist.length, icon: Heart },
                { label: "Cart", value: cart.length, icon: ShoppingBag },
              ].map(stat => (
                <div key={stat.label} className="text-center">
                  <p className="text-xl font-semibold text-luxury-gold">{stat.value}</p>
                  <p className="text-[9px] tracking-widest uppercase text-zinc-500 font-light">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tier Badge */}
          <div className="mt-6 flex items-center space-x-3 relative z-10">
            <div className="flex -space-x-0.5">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} className="w-3.5 h-3.5 text-luxury-gold fill-current" />
              ))}
            </div>
            <span className="text-[10px] text-zinc-400 font-light tracking-wider">Platinum Tier • Member since June 2025</span>
          </div>
        </motion.div>

        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto pb-2 mb-8 space-x-1 border-b border-zinc-900 scrollbar-none">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`dash-tab-${tab.id}`}
                className={`flex items-center space-x-2 px-4 py-2.5 text-xs tracking-wider uppercase font-medium whitespace-nowrap transition-all duration-300 relative pb-3 ${
                  isActive ? "text-luxury-gold" : "text-zinc-500 hover:text-zinc-300"
                }`}
                onClick={() => setActiveTab(tab.id)}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                {isActive && (
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-luxury-gold"
                    layoutId="dashTabLine"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <AnimatedTabContent activeTab={activeTab}>

          {/* ── OVERVIEW ── */}
          {activeTab === "overview" && (
            <div className="space-y-8">
              {/* Recent Order Widget */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-serif tracking-wide text-white uppercase">Recent Orders</h2>
                  <button onClick={() => setActiveTab("orders")} className="text-[10px] text-luxury-gold tracking-widest uppercase hover:text-luxury-gold-light flex items-center space-x-1">
                    <span>View All</span><ChevronRight className="w-3 h-3" />
                  </button>
                </div>
                <div className="space-y-3">
                  {MOCK_ORDERS.slice(0, 2).map((order, i) => (
                    <motion.div
                      key={order.id}
                      custom={i}
                      variants={fadeUp}
                      initial="hidden"
                      animate="show"
                      className="flex items-center space-x-4 p-4 rounded-xl bg-luxury-dark/60 border border-zinc-900 hover:border-luxury-gold/20 transition-colors"
                    >
                      <img src={order.image} alt={order.name} className="w-14 h-14 object-cover rounded-lg border border-zinc-800" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-white truncate font-medium">{order.name}</p>
                        <p className="text-[10px] text-zinc-500 mt-0.5">{order.id} · {order.date}</p>
                      </div>
                      <div className="text-right space-y-1.5">
                        <p className="text-sm font-semibold text-luxury-gold">${order.price.toLocaleString()}</p>
                        <StatusBadge status={order.status} />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Upcoming Appointment Widget */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base font-serif tracking-wide text-white uppercase">Next Appointment</h2>
                  <button onClick={() => setActiveTab("appointments")} className="text-[10px] text-luxury-gold tracking-widest uppercase hover:text-luxury-gold-light flex items-center space-x-1">
                    <span>All Bookings</span><ChevronRight className="w-3 h-3" />
                  </button>
                </div>
                <motion.div
                  custom={0}
                  variants={fadeUp}
                  initial="hidden"
                  animate="show"
                  className="p-5 rounded-xl border border-luxury-gold/25 bg-luxury-gold/5"
                  style={{ background: "linear-gradient(135deg, rgba(172,87,26,0.06) 0%, transparent 100%)" }}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[10px] tracking-widest text-luxury-gold uppercase font-semibold mb-1.5">Upcoming</p>
                      <h3 className="text-base font-serif text-white">{MOCK_APPOINTMENTS[0].type}</h3>
                      <p className="text-xs text-zinc-400 font-light mt-1.5">
                        {MOCK_APPOINTMENTS[0].date} · {MOCK_APPOINTMENTS[0].time}
                      </p>
                      <p className="text-xs text-zinc-500 mt-0.5">with {MOCK_APPOINTMENTS[0].stylist}</p>
                    </div>
                    <span className="text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full border text-green-400 bg-green-400/10 border-green-400/30">
                      Confirmed
                    </span>
                  </div>
                  <p className="text-[10px] text-zinc-600 mt-3 font-light">{MOCK_APPOINTMENTS[0].location}</p>
                </motion.div>
              </div>

              {/* AI Lookbook Teaser */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-luxury-gold" />
                    <h2 className="text-base font-serif tracking-wide text-white uppercase">AI Styled For You</h2>
                  </div>
                  <button onClick={() => setActiveTab("lookbook")} className="text-[10px] text-luxury-gold tracking-widest uppercase hover:text-luxury-gold-light flex items-center space-x-1">
                    <span>Full Lookbook</span><ChevronRight className="w-3 h-3" />
                  </button>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {aiLookbook.map((p, i) => (
                    <motion.div
                      key={p.id}
                      custom={i}
                      variants={fadeUp}
                      initial="hidden"
                      animate="show"
                      className="relative group rounded-xl overflow-hidden aspect-[3/4] border border-zinc-900 hover:border-luxury-gold/35 transition-colors cursor-pointer"
                      onClick={() => addToCart(p, 1)}
                    >
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />
                      <div className="absolute bottom-0 left-0 right-0 p-3">
                        <p className="text-[10px] text-white truncate font-medium">{p.name}</p>
                        <p className="text-[10px] text-luxury-gold font-semibold">${p.price.toLocaleString()}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── ORDERS ── */}
          {activeTab === "orders" && (
            <div className="space-y-4">
              <h2 className="text-lg font-serif tracking-wide text-white uppercase mb-6">Order History</h2>
              {MOCK_ORDERS.map((order, i) => (
                <motion.div
                  key={order.id}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate="show"
                  className="flex flex-col sm:flex-row sm:items-center space-y-3 sm:space-y-0 sm:space-x-5 p-5 rounded-xl bg-luxury-dark/60 border border-zinc-900 hover:border-luxury-gold/20 transition-colors"
                >
                  <img src={order.image} alt={order.name} className="w-16 h-20 object-cover rounded-lg border border-zinc-800 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white">{order.name}</p>
                    <p className="text-[10px] text-zinc-500 mt-1 tracking-wider">ORDER {order.id}</p>
                    <p className="text-[10px] text-zinc-600 mt-0.5 font-light">Placed on {order.date}</p>
                  </div>
                  <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start space-x-3 sm:space-x-0 sm:space-y-2">
                    <p className="text-sm font-semibold text-luxury-gold">${order.price.toLocaleString()}</p>
                    <StatusBadge status={order.status} />
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* ── APPOINTMENTS ── */}
          {activeTab === "appointments" && (
            <div className="space-y-6">
              <h2 className="text-lg font-serif tracking-wide text-white uppercase mb-6">Couture Bookings</h2>
              {MOCK_APPOINTMENTS.map((appt, i) => (
                <motion.div
                  key={appt.id}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate="show"
                  className="p-6 rounded-xl border border-zinc-900 bg-luxury-dark/60 hover:border-luxury-gold/20 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between space-y-3 sm:space-y-0">
                    <div>
                      <p className="text-[10px] tracking-widest text-luxury-gold uppercase font-semibold mb-2">
                        {appt.type}
                      </p>
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2 text-sm text-white">
                          <Calendar className="w-4 h-4 text-zinc-500" />
                          <span>{appt.date} at {appt.time}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-xs text-zinc-400 font-light">
                          <User className="w-3.5 h-3.5 text-zinc-600" />
                          <span>Personal Stylist: {appt.stylist}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-xs text-zinc-500 font-light">
                          <Settings className="w-3.5 h-3.5 text-zinc-700" />
                          <span>{appt.location}</span>
                        </div>
                      </div>
                    </div>
                    <span className={`self-start text-[10px] font-semibold tracking-wider uppercase px-3 py-1.5 rounded-full border ${
                      appt.status === "confirmed"
                        ? "text-green-400 bg-green-400/10 border-green-400/30"
                        : "text-luxury-gold bg-luxury-gold/10 border-luxury-gold/30"
                    }`}>
                      {appt.status}
                    </span>
                  </div>
                </motion.div>
              ))}

              {/* Book new appointment CTA */}
              <motion.div
                custom={2}
                variants={fadeUp}
                initial="hidden"
                animate="show"
                className="p-6 rounded-xl border border-dashed border-zinc-800 hover:border-luxury-gold/30 text-center cursor-pointer transition-colors group"
              >
                <Calendar className="w-8 h-8 text-zinc-700 group-hover:text-luxury-gold mx-auto mb-3 transition-colors" />
                <p className="text-sm text-zinc-500 group-hover:text-zinc-300 transition-colors font-light">Book a New Styling Appointment</p>
                <p className="text-[10px] text-zinc-700 mt-1 font-light tracking-wider">Availability across Paris, Milan & London</p>
              </motion.div>
            </div>
          )}

          {/* ── AI TAILORING ── */}
          {activeTab === "tailoring" && (
            <div className="max-w-lg space-y-8">
              <div>
                <div className="flex items-center space-x-2 text-luxury-gold mb-1">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-[10px] tracking-luxury uppercase font-semibold">AI Precision Tailoring</span>
                </div>
                <h2 className="text-lg font-serif tracking-wide text-white uppercase">Your Body Measurements</h2>
                <p className="text-xs text-zinc-500 font-light leading-relaxed mt-2">
                  Store your measurements for our AI to offer precisely tailored recommendations and assist our couture ateliers in preparing bespoke garments.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { key: "height", label: "Height", unit: "cm", placeholder: "e.g. 168" },
                  { key: "chest", label: "Chest / Bust", unit: "cm", placeholder: "e.g. 88" },
                  { key: "waist", label: "Waist", unit: "cm", placeholder: "e.g. 68" },
                  { key: "hips", label: "Hips", unit: "cm", placeholder: "e.g. 92" },
                  { key: "shoulder", label: "Shoulder Width", unit: "cm", placeholder: "e.g. 38" },
                ].map((field, i) => (
                  <motion.div
                    key={field.key}
                    custom={i}
                    variants={fadeUp}
                    initial="hidden"
                    animate="show"
                    className="space-y-1.5"
                  >
                    <label className="text-[10px] tracking-widest uppercase text-zinc-400 font-medium">
                      {field.label}
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        id={`measure-${field.key}`}
                        className="w-full bg-luxury-black/60 border border-zinc-800 focus:border-luxury-gold/60 text-white text-sm px-4 py-3 rounded-lg focus:outline-none transition-colors duration-300 placeholder-zinc-600 pr-14"
                        placeholder={field.placeholder}
                        value={measurements[field.key as keyof typeof measurements]}
                        onChange={(e) => setMeasurements(prev => ({ ...prev, [field.key]: e.target.value }))}
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] text-zinc-600 tracking-widest uppercase font-medium">
                        {field.unit}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.button
                id="save-measurements-btn"
                className={`w-full py-3.5 rounded-lg text-xs font-semibold tracking-luxury uppercase transition-all duration-300 flex items-center justify-center space-x-2 ${
                  measureSaved
                    ? "bg-green-500/20 border border-green-500/40 text-green-400"
                    : "bg-luxury-gold hover:bg-luxury-gold-light text-white"
                }`}
                style={{ boxShadow: measureSaved ? "none" : "0 0 20px rgba(172,87,26,0.25)" }}
                onClick={handleSaveMeasurements}
                whileTap={{ scale: 0.98 }}
              >
                {measureSaved ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    <span>Measurements Saved to AI Profile</span>
                  </>
                ) : (
                  <>
                    <Ruler className="w-4 h-4" />
                    <span>Save Measurements</span>
                  </>
                )}
              </motion.button>

              <div className="p-4 rounded-lg bg-luxury-gold/5 border border-luxury-gold/15">
                <div className="flex items-center space-x-2 text-luxury-gold mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span className="text-[10px] tracking-widest uppercase font-semibold">AI Tailoring Intelligence</span>
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed font-light">
                  Your measurements are securely stored and used by our AI Concierge to filter recommended garments by precise fit,
                  advise couture adjustments, and brief our master tailors ahead of your fittings.
                </p>
              </div>
            </div>
          )}

          {/* ── LOOKBOOK ── */}
          {activeTab === "lookbook" && (
            <div className="space-y-8">
              <div>
                <div className="flex items-center space-x-2 text-luxury-gold mb-1">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-[10px] tracking-luxury uppercase font-semibold">AI Curated For You</span>
                </div>
                <h2 className="text-lg font-serif tracking-wide text-white uppercase">Your Personal Lookbook</h2>
                <p className="text-xs text-zinc-500 font-light leading-relaxed mt-1">
                  Curated by Modeva AI based on your browsing patterns, size profile, and seasonal preferences.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {PRODUCTS.filter(p => p.rating >= 4.8).slice(0, 6).map((p, i) => (
                  <motion.div
                    key={p.id}
                    custom={i}
                    variants={fadeUp}
                    initial="hidden"
                    animate="show"
                    className="group border border-zinc-900 hover:border-luxury-gold/30 rounded-xl overflow-hidden bg-luxury-dark/40 transition-all duration-500"
                  >
                    <div className="aspect-[4/5] relative overflow-hidden">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-3 left-3 flex items-center space-x-1 px-2 py-1 rounded-full bg-luxury-black/90 border border-luxury-gold text-[9px] text-luxury-gold font-semibold uppercase tracking-wider">
                        <Sparkles className="w-2.5 h-2.5" />
                        <span>AI Pick</span>
                      </div>
                    </div>
                    <div className="p-4 space-y-3">
                      <div>
                        <p className="text-[9px] text-zinc-500 tracking-widest uppercase">{p.category}</p>
                        <h3 className="text-sm font-medium text-white mt-0.5">{p.name}</h3>
                        <p className="text-sm font-semibold text-luxury-gold mt-1">${p.price.toLocaleString()}</p>
                      </div>
                      <button
                        className="w-full bg-luxury-gold/10 hover:bg-luxury-gold text-luxury-gold hover:text-white border border-luxury-gold/30 hover:border-luxury-gold text-[10px] tracking-wider uppercase font-semibold py-2 rounded-lg flex items-center justify-center space-x-1.5 transition-all duration-300"
                        onClick={() => addToCart(p, 1)}
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add to Atelier Cart</span>
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

        </AnimatedTabContent>
      </div>
    </div>
  );
};

// Shared animated content wrapper
const AnimatedTabContent: React.FC<{ activeTab: string; children: React.ReactNode }> = ({ activeTab, children }) => (
  <motion.div
    key={activeTab}
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -16 }}
    transition={{ duration: 0.35, ease: "easeInOut" }}
  >
    {children}
  </motion.div>
);
