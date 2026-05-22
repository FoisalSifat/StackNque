import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  Zap, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Check, 
  Layers,
  ChevronRight,
  TrendingUp,
  Award,
  BookOpen
} from "lucide-react";
import { Link } from "react-router-dom";

export const LandingPageDetail = () => {
  const [localLang, setLocalLang] = useState<string>("BN");
  const isBN = localLang === "BN";

  // A/B Testing Simulator states
  const [activeVersion, setActiveVersion] = useState<"A" | "B" | "C">("A");
  const [showInquiryForm, setShowInquiryForm] = useState<boolean>(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const abCampaigns = {
    A: {
      headline: isBN ? "“বিদ্যুৎ গতিতে লোড হবে আপনার প্রোডাক্ট পেজ”" : "“Zero Lag. Multi-tenant Speed Out of the Box.”",
      focusedOn: isBN ? "স্পিড ও পারফরম্যান্স" : "Speed & Core Velocity",
      vibe: isBN ? "হাই-কনভার্টিং" : "99+ Performance Rating",
      estimatedCR: "5.45%",
      color: "border-blue-500/30 text-blue-400 bg-blue-500/5"
    },
    B: {
      headline: isBN ? "“১-ক্লিকে অনলাইন পেমেন্ট ইন্টিগ্রেশন ও সরাসরি সেলস ট্র্যাক”" : "“One-Click Card Checkouts Configured in 1 Day.”",
      focusedOn: isBN ? "পেমেন্ট ও ওয়ান-ক্লিক মেথড" : "Automated Card Billing",
      vibe: isBN ? "সহজ ইন্টিগ্রেশন চ্যানেল" : "Direct Card Integration",
      estimatedCR: "7.82%",
      color: "border-emerald-500/30 text-emerald-400 bg-emerald-500/5"
    },
    C: {
      headline: isBN ? "“গ্লোবাল গাইডলাইন ও সর্বোচ্চ ডাটা সিকিউরিটি সিলস”" : "“Sustained security trusted by investors worldwide.”",
      focusedOn: isBN ? "নিরাপত্তা ও ট্রাস্ট" : "Extreme Data Protection",
      vibe: isBN ? "হাই-প্রোটেকটেড" : "Supabase Authenticated Layer",
      estimatedCR: "4.12%",
      color: "border-fuchsia-500/30 text-fuchsia-400 bg-fuchsia-500/5"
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
        <div className="absolute top-20 left-10 w-[450px] h-[450px] bg-blue-400/[0.04] blur-[140px] rounded-full" />
        <div className="absolute top-1/4 right-10 w-[550px] h-[550px] bg-cyan-500/[0.03] blur-[160px] rounded-full" />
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
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-bold text-blue-300 uppercase tracking-wider">
                <Zap size={14} className="animate-pulse" />
                {isBN ? "⚡️ হাই-র‍্যাংক কনভার্শন ল্যান্ডিং মেশিন" : "⚡️ HYPER-FOCUSED CONVERSION MECHANISM"}
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-white leading-tight tracking-tight">
                {isBN ? "হাই-কনভার্টিং" : "Focused Landing"} <br />
                <span className="text-gradient-orange">{isBN ? "ল্যান্ডিং পেজ সলিউশন" : "Page Blueprint"}</span>
              </h1>

              <p className="text-lg md:text-xl text-slate-300 font-sans leading-relaxed tracking-wide font-normal">
                {isBN 
                  ? "একটি ভালো ল্যান্ডিং পেজই পারে ভিজিটরকে নিমিষেই ক্রেতায় রূপান্তর করতে। আমরা সুনির্দিষ্ট সিঙ্গেল টার্গেট লেআউট, আকর্ষণীয় ব্রেকডাউন সেকশন এবং রেসপন্সিভ ইমেল/ফোন লিড এক্সট্রাকশন ফর্ম সহ চোখধাঁধানো ল্যান্ডিং পেজ তৈরি করি।" 
                  : "Ditch boring generic homepages. We build lightning-fast single-target landing pages backed by crisp benefit blocks, trust signals, and elegant lead grab forms designed to convert raw traffic."}
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-primary-orange">8.4%</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "গড় সাইন-আপ রেট" : "Avg Sign-Up Rate"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-emerald-400">0.4s</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "ইনস্ট্যান্ট পেইন্ট স্পিড" : "Interactive FCP"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-blue-400">SEO</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "সার্চ ইঞ্জিন অপ্টিমাইজড" : "Auto Meta Tags"}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Interactive A/B Testing Copywriting Simulator */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative w-full max-w-[420px] rounded-[36px] bg-[#0c0d12]/75 border border-white/5 p-6 flex flex-col justify-between overflow-hidden shadow-[20px_20px_60px_rgba(0,0,0,0.6)] group hover:border-blue-500/20 transition-all duration-500"
            >
              <div className="absolute -right-20 -top-20 w-60 h-60 bg-blue-400/10 blur-[60px] rounded-full group-hover:bg-blue-400/15 transition-all duration-500" />
              
              <div className="relative z-10 flex flex-col space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <span className="text-[10px] font-mono tracking-widest text-[#666] font-extrabold uppercase">{isBN ? "স্লট এ/বি কপিরাইটিং টেস্ট" : "HEADLINE A/B TESTING ENGINE"}</span>
                  <Layers size={16} className="text-blue-400" />
                </div>

                {/* Choose Segment */}
                <div className="flex gap-2 bg-white/5 p-1 rounded-xl text-[10px] font-bold">
                  {(["A", "B", "C"] as const).map((version) => (
                    <button
                      key={version}
                      onClick={() => setActiveVersion(version)}
                      className={`flex-1 py-1.5 rounded-lg text-center cursor-pointer uppercase transition-colors duration-200 ${
                        activeVersion === version ? "bg-blue-500 text-black font-extrabold" : "text-slate-400 hover:text-white"
                      }`}
                    >
                      Ver {version}
                    </button>
                  ))}
                </div>

                {/* Interactive render box */}
                <div className="bg-[#121318]/90 border border-white/5 rounded-2xl p-4 space-y-4 shadow-inner min-h-[140px] flex flex-col justify-between">
                  <div className="space-y-1">
                    <span className="text-[8px] uppercase tracking-wider font-mono text-slate-500">{isBN ? "টার্গেট ফোকাস পয়েন্ট:" : "Target Focus Goal:"}</span>
                    <div className="text-xs font-bold text-white">{abCampaigns[activeVersion].focusedOn}</div>
                  </div>

                  <p className="text-[12.5px] leading-relaxed font-semibold italic text-slate-200">
                    {abCampaigns[activeVersion].headline}
                  </p>

                  <div className="flex justify-between items-center pt-2 border-t border-white/5">
                    <span className="text-[9px] uppercase tracking-widest bg-white/5 px-2 py-0.5 rounded text-slate-400 font-mono">{abCampaigns[activeVersion].vibe}</span>
                    <div className="text-xs text-right">
                      <span className="text-[8px] text-slate-500 uppercase block leading-none">{isBN ? "সম্ভাব্য রূপান্তর" : "Est. Conversion"}</span>
                      <strong className="text-emerald-400 font-mono">{abCampaigns[activeVersion].estimatedCR}</strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-[10px] text-slate-500 border-t border-white/5 pt-4 mt-4 flex items-center justify-between">
                <span>Highly Responsive Content Grids</span>
                <span>Sub-Second Server Speed</span>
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
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-6">
                <Zap size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "সুনির্দিষ্ট সিঙ্গেল টার্গেট লেআউট" : "Hyper-focused Single Goal"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "কোনো বাড়তি ডিস্ট্রাকশন ছাড়া সুনির্দিষ্ট কল-টু-অ্যাকশন (CTA), যা ইউজারের সাইন-আপ বা পারচেজ রেট বহুগুণ বাড়িয়ে দেয়।"
                  : "Stripping distractions down to guide visitor action down a frictionless path of registration or immediate purchase."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              01 // TARGET DRIVEN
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
                <BookOpen size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "সহজ ও স্পষ্ট বেনিফিটস ব্রেকডাউন" : "Explicit Features Breakdowns"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "আপনার সার্ভিসের মূল সুবিধাগুলো সহজে রিফ্রেশিং আইকন ও স্টাইলিশ কার্ড দিয়ে তুলে ধরার কাস্টম আর্কিটেকচার।"
                  : "Aesthetic bento grid groupings showcasing core product benefits, specifications, and client problem resolutions."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              02 // STRUCTURAL VALUE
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
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-6">
                <Award size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "সোশ্যাল প্রুফ ও হাই-ট্রাস্ট মেট্রিক্স" : "High-Trust Validation Signals"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "রিয়েল টেস্টিমোনিয়াল স্লাইডার, ট্রাস্ট ব্যাজেস এবং রেটিং স্টার্টস কলাম যা ইউজারের ব্র্যান্ড বিশ্বস্ততা কয়েক গুণ বাড়িয়ে দেয়।"
                  : "Social proof carousels, numeric project statistics, and certification stamps strategically aligned to reinforce trust."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              03 // VALIDATED SIGNALS
            </span>
          </motion.div>
        </div>

        {/* BOTTOM CALL TO ACTION */}
        <div className="bg-[#090a0f] border border-white/5 rounded-[32px] p-8 md:p-12 text-center max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute right-0 bottom-0 w-[300px] h-[300px] bg-blue-500/[0.02] blur-[100px] rounded-full pointer-events-none" />
          
          <div className="relative z-10 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
              {isBN ? "আপনার প্রোডাক্টের প্রধান ল্যান্ডিং পেজ তৈরি করতে প্রস্তুত?" : "Convert Paid Audiences Into Buyers"}
            </h3>

            <button 
              onClick={() => setShowInquiryForm(true)}
              className="py-4 px-8 rounded-xl bg-primary-orange text-black font-extrabold text-sm hover:bg-white hover:text-black transition-all duration-300 shadow-xl inline-flex items-center gap-2 cursor-pointer"
            >
              {isBN ? "ল্যান্ডিং সেশন প্রস্তাব ফিক্স করুন" : "Schedule Landing Project Call"}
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
                  {isBN ? "ল্যান্ডিং পেজ আলোচনা" : "Landing Page Concept"}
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
                      <h4 className="font-bold text-lg text-white">{isBN ? "প্রস্তাব সাকসেসফুল!" : "Submitted!"}</h4>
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
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-300"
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
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-300"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "আপনার প্রোডাক্ট বা ল্যান্ডিং উইন্ডো আইডিয়া:" : "Product Concept & Copywriting Goals:"}</label>
                      <textarea 
                        name="message"
                        value={formData.message}
                        onChange={handleInquiryChange}
                        rows={3}
                        placeholder={isBN ? "যেমন: নতুন অ্যাপ রিলিজের জন্য কাস্টম ল্যান্ডিং পেজ..." : "e.g., Conversion optimized page promoting software releases..."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-300 resize-none"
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
                        className="flex-1 py-3 px-4 rounded-xl bg-blue-500 hover:bg-blue-600 text-xs font-bold text-black"
                      >
                        {isBN ? "অনুরোধ বুক করুন" : "Submit Request"}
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
