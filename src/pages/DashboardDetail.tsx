import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  LayoutDashboard, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Check, 
  BarChart3,
  Users,
  Lock,
  Download,
  Terminal,
  Database,
  TrendingUp,
  Sliders
} from "lucide-react";
import { Link } from "react-router-dom";

export const DashboardDetail = () => {
  const [localLang, setLocalLang] = useState<string>("BN");
  const isBN = localLang === "BN";

  // Chart Analyzer states
  const [selectedMetric, setSelectedMetric] = useState<"sales" | "users" | "conversion">("sales");
  const [showInquiryForm, setShowInquiryForm] = useState<boolean>(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const metricStats = {
    sales: {
      title: isBN ? "মাসিক বিক্রয় রেভিনিউ" : "Monthly Sales Revenue",
      value: "$42,590",
      change: "+24.8% vs last month",
      graphHeights: [45, 60, 50, 75, 90, 85, 100],
      color: "from-rose-500 to-orange-500",
      textColor: "text-rose-400"
    },
    users: {
      title: isBN ? "সক্রিয় ইউজার ট্রাফিক" : "Active Client Volume",
      value: "8,940 users",
      change: "+12.4% vs last month",
      graphHeights: [30, 45, 60, 55, 70, 95, 80],
      color: "from-blue-500 to-cyan-500",
      textColor: "text-blue-400"
    },
    conversion: {
      title: isBN ? "গড় কনভার্সন অপ্টিমাইজেশন" : "Session Conversion Rate",
      value: "4.82%",
      change: "+1.92% vs last month",
      graphHeights: [55, 40, 70, 65, 80, 75, 95],
      color: "from-emerald-500 to-teal-500",
      textColor: "text-emerald-400"
    }
  };

  const handleInquiryChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedInquiry(true);
    setTimeout(() => {
      setShowInquiryForm(false);
      setSubmittedInquiry(false);
      setFormData({ name: "", phone: "", message: "" });
    }, 4500);
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-slate-100 overflow-hidden font-sans">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none z-0">
        <div className="absolute top-20 left-10 w-[450px] h-[450px] bg-rose-500/[0.04] blur-[140px] rounded-full" />
        <div className="absolute top-1/4 right-10 w-[550px] h-[550px] bg-orange-500/[0.03] blur-[160px] rounded-full" />
      </div>

      {/* Navigation actions bar */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 flex flex-row justify-between items-center gap-4">
        <Link 
          to="/services" 
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 hover:border-primary-orange/30 transition-all duration-300"
        >
          <ArrowLeft size={14} className="text-primary-orange" />
          {isBN ? "সার্ভিসসমূহে ফিরে যান" : "Back to Services"}
        </Link>

        <div className="flex items-center gap-1 bg-[#121318]/90 border border-white/10 p-1 rounded-full text-[11px] font-bold shrink-0 shadow-lg">
          <button
            onClick={() => setLocalLang("BN")}
            className={`px-3.5 py-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              localLang === "BN"
                ? "bg-primary-orange text-black font-black shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            বাংলা
          </button>
          <button
            onClick={() => setLocalLang("EN")}
            className={`px-3.5 py-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              localLang === "EN"
                ? "bg-primary-orange text-black font-black shadow-md"
                : "text-slate-400 hover:text-white"
            }`}
          >
            English
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-8 pb-32">
        
        {/* HERO HEADER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-xs font-bold text-rose-400 uppercase tracking-wider">
                <LayoutDashboard size={14} className="animate-pulse" />
                {isBN ? "📊 কর্পোরেট অ্যাডমিন ও এনালাইটিক্স গেটওয়ে" : "📊 EXECUTIVE OPERATIONS CONTROL"}
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-white leading-tight tracking-tight">
                {isBN ? "ড্যাশবোর্ড ও কাস্টম" : "Enterprise Control"} <br />
                <span className="text-gradient-orange">{isBN ? "অ্যাডমিন প্যানেল সলিউশন" : "Dashboard Panel"}</span>
              </h1>

              <p className="text-lg md:text-xl text-slate-300 font-sans leading-relaxed tracking-wide font-normal">
                {isBN 
                  ? "আপনার ব্যবসায়ের জটিল ডাটা সোর্সগুলোকে আনুন একটি সুন্দর ভিউতে। আমরা রিকার্সিভ CRUD প্যানেল, কাস্টম ইউজার রোলস, অ্যাডভান্সড চার্ট ও গ্রাফ এবং সুপার-ফাস্ট এক্সেল এক্সপোর্ট মডিউল সহ হাই-পারফরম্যান্স সিকিউরড অ্যাডমিন ড্যাশবোর্ড তৈরি করি।" 
                  : "Consolidate complex databases into single elegant control rooms. We build custom admin dashboards with secured multi-role access controls, beautiful chart libraries, and optimized CRUD flows."}
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-primary-orange">Multi-role</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "ইউজার রোলস অ্যাক্সেস" : "Secured Roles"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-rose-400">Recharts</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "ইন্টারেক্টিভ গ্রাফস" : "Data Visuals"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-blue-400">Export</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "বাল্ক এক্সপোর্ট ডাটা" : "Sheet Exports"}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Interactive live business statistics graph customizer */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative w-full max-w-[420px] rounded-[36px] bg-[#0c0d12]/75 border border-white/5 p-6 flex flex-col justify-between overflow-hidden shadow-[20px_20px_60px_rgba(0,0,0,0.6)] group hover:border-rose-500/20 transition-all duration-500"
            >
              <div className="absolute -right-20 -top-20 w-60 h-60 bg-rose-500/10 blur-[60px] rounded-full group-hover:bg-rose-500/15 transition-all duration-500" />
              
              <div className="relative z-10 flex flex-col space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <span className="text-[10px] font-mono tracking-widest text-rose-400 font-extrabold uppercase">{isBN ? "লাইভ ডাটা এনালিটিক্স" : "REAL-TIME REPORT ENGINE"}</span>
                  <Sliders size={16} className="text-rose-400" />
                </div>

                {/* Metric Selector Tabs */}
                <div className="flex gap-2 bg-white/5 p-1 rounded-xl text-[10px] font-bold">
                  {(["sales", "users", "conversion"] as const).map((metric) => (
                    <button
                      key={metric}
                      onClick={() => setSelectedMetric(metric)}
                      className={`flex-1 py-1.5 rounded-lg text-center cursor-pointer uppercase transition-colors duration-200 ${
                        selectedMetric === metric ? "bg-rose-500 text-black font-extrabold" : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {metric}
                    </button>
                  ))}
                </div>

                {/* Selected statistics render */}
                <div className="bg-[#121318]/90 border border-white/5 rounded-2xl p-4 space-y-4 shadow-inner">
                  <div>
                    <div className="text-[10px] text-slate-500 font-mono tracking-wider">{metricStats[selectedMetric].title}</div>
                    <div className="flex items-baseline gap-1.5 mt-1">
                      <span className="text-2xl font-black font-display text-white">{metricStats[selectedMetric].value}</span>
                      <span className={`text-[10px] font-bold font-mono ${metricStats[selectedMetric].textColor}`}>{metricStats[selectedMetric].change}</span>
                    </div>
                  </div>

                  {/* Animated Heights Bars represent Recharts/D3 customization */}
                  <div className="flex justify-between items-end h-20 pt-4 px-2">
                    {metricStats[selectedMetric].graphHeights.map((h, idx) => (
                      <motion.div 
                        key={idx}
                        className={`w-3.5 rounded-t-md bg-gradient-to-t ${metricStats[selectedMetric].color} border-t border-white/20`}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ type: "spring", stiffness: 100, damping: 10 }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="text-[10px] text-slate-500 border-t border-white/5 pt-4 mt-4 flex items-center justify-between">
                <span>D3 / Recharts Interactive Vibe</span>
                <span>Optimized Admin Control</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* BRUTALIST KEY HIGHLIGHTS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-[24px] bg-[#121318]/40 border border-white/5 hover:border-white/10 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-400 mb-6">
                <Database size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "মাল্টি-সোর্স কুয়েরি ও CRUD" : "Multi-source CRUD Engines"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "বিভিন্ন ডাটাবেজ সোর্স যেমন SQL বা নোড ব্যাকএন্ড থেকে নিরাপদে ডাটা তুলে এনে কাস্টমাইজড ক্রিয়েট, রিড, আপডেট, ডিলিট ব্যবস্থা।"
                  : "Directly connect database tables ensuring rapid row creation, batch updating, dynamic editing, and nested logging."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              01 // CORE ARCHITECTURE
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 rounded-[24px] bg-[#121318]/40 border border-white/5 hover:border-white/10 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-primary-orange mb-6">
                <Lock size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "রোল-ভিত্তিক ইউজার অ্যাক্সেস" : "Secured RBAC Permissions"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "অ্যাডমিন, এডিটর, মড্যারেটর বা সাধারণ ইউজারের ক্ষমতা আলাদা করে নির্দিষ্ট ড্যাশবোর্ড ও রিপোর্ট দেখার সুরক্ষিত সুরক্ষা ব্যবস্থা।"
                  : "Define clear executive controls restricting route access based on validated system roles with Supabase token validation."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              02 // ACCESS ENGINE
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 rounded-[24px] bg-[#121318]/40 border border-white/5 hover:border-white/10 transition-all duration-300 flex flex-col justify-between md:col-span-2 lg:col-span-1"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-6">
                <Download size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "ফাস্ট ডাটা এক্সপোর্ট মডিউল" : "Instant Sheet Export Blocks"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "যেকোনো বিপুল তথ্যসমৃদ্ধ গ্রিড থেকে বাটন ক্লিকের মাধ্যমে এক্সেল বা পিডিএফ ফাইল আকারে রিপোর্টিং ডাটা ডাউনলোড করার ফিচার।"
                  : "Optimize data collection. Enable management boards to export system query tables down to CSV formatting instantly."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              03 // VALUED PRODUCTIVITY
            </span>
          </motion.div>
        </div>

        {/* BOTTOM CALL TO ACTION */}
        <div className="bg-[#090a0f] border border-white/5 rounded-[32px] p-8 md:p-12 text-center max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute right-0 bottom-0 w-[300px] h-[300px] bg-rose-500/[0.02] blur-[100px] rounded-full pointer-events-none" />
          
          <div className="relative z-10 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
              {isBN ? "আপনার ব্যবসায়িক ডাটা নিয়ন্ত্রণ করতে চান?" : "Unlock Complete Business Control"}
            </h3>

            <button 
              onClick={() => setShowInquiryForm(true)}
              className="py-4 px-8 rounded-xl bg-primary-orange text-black font-extrabold text-sm hover:bg-white hover:text-black transition-all duration-300 shadow-xl inline-flex items-center gap-2 cursor-pointer"
            >
              {isBN ? "ড্যাশবোর্ড ডেমো আলোচনা সেশন নিন" : "Schedule Dashboard Concept Call"}
              <Sparkles size={16} />
            </button>
          </div>
        </div>

        {/* Modal form layout */}
        <AnimatePresence>
          {showInquiryForm && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/85 backdrop-blur-md"
            >
              <motion.div 
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="relative w-full max-w-md bg-[#0d0e12] border border-white/10 rounded-[28px] p-8 shadow-2xl overflow-hidden"
              >
                <h3 className="text-xl sm:text-2xl font-display font-black text-white mb-2">
                  {isBN ? "ড্যাশবোর্ড প্রজেক্ট কনসালটেশন" : "Dashboard Solution Proposal"}
                </h3>

                {submittedInquiry ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 flex flex-col items-center justify-center text-center space-y-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                      <Check className="stroke-[3]" size={32} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-white">{isBN ? "সাকসেসফুল প্রস্তাব সাবমিট!" : "Submitted Successfully!"}</h4>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "নাম:" : "Representative Name:"}</label>
                      <input 
                        type="text" 
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleInquiryChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-rose-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "মোবাইল নাম্বার:" : "Mobile / WhatsApp Number:"}</label>
                      <input 
                        type="tel" 
                        required
                        name="phone"
                        value={formData.phone}
                        onChange={handleInquiryChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-rose-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "আপনার ডাটাবেজ বা প্রয়োজনীয় ড্যাশবোর্ড ধারণা:" : "Current Databases & Operational Needs:"}</label>
                      <textarea 
                        name="message"
                        value={formData.message}
                        onChange={handleInquiryChange}
                        rows={3}
                        placeholder={isBN ? "যেমন: আমাদের লোকাল একাউন্টিং ডাটাবেজের জন্য কাস্টম এনালিটিক্স ড্যাশবোর্ড..." : "e.g., Accounting operations tracker for stock sync..."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-rose-500 resize-none"
                      />
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button 
                        type="button" 
                        onClick={() => setShowInquiryForm(false)}
                        className="flex-1 py-3 px-4 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-slate-400"
                      >
                        {isBN ? "বাতিল" : "Cancel"}
                      </button>
                      <button 
                        type="submit" 
                        className="flex-1 py-3 px-4 rounded-xl bg-rose-500 hover:bg-rose-600 text-xs font-bold text-slate-900 hover:text-white"
                      >
                        {isBN ? "অনুরোধ সাবমিট করুন" : "Submit Request"}
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};
