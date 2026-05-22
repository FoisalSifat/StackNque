import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  PenTool, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Check, 
  BookOpen,
  Share2,
  Bookmark,
  Heart,
  Settings,
  Eye
} from "lucide-react";
import { Link } from "react-router-dom";

export const BlogDetail = () => {
  const [localLang, setLocalLang] = useState<string>("BN");
  const isBN = localLang === "BN";

  // Typography swapper states
  const [selectedFont, setSelectedFont] = useState<"sans" | "serif" | "mono">("sans");
  const [showInquiryForm, setShowInquiryForm] = useState<boolean>(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const typographies = {
    sans: {
      label: "Inter Sans",
      class: "font-sans tracking-normal leading-relaxed text-[13px] sm:text-[14px]",
      meta: "Ideal for clean, high-speed modern digital screens."
    },
    serif: {
      label: "Editorial Serif",
      class: "font-serif tracking-wide leading-loose text-[14px] sm:text-[15px] italic",
      meta: "Perfect for long-form essays, rich-text thoughts, and deep articles."
    },
    mono: {
      label: "JetBrains Mono",
      class: "font-mono tracking-tight leading-relaxed text-[12px] sm:text-[13px]",
      meta: "Best-suited for code snippets, guides, and engineering logs."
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
        <div className="absolute top-20 left-10 w-[450px] h-[450px] bg-zinc-500/[0.04] blur-[140px] rounded-full" />
        <div className="absolute top-1/4 right-10 w-[550px] h-[550px] bg-neutral-500/[0.03] blur-[160px] rounded-full" />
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
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-zinc-500/10 border border-zinc-500/20 text-xs font-bold text-zinc-400 uppercase tracking-wider">
                <PenTool size={14} className="animate-pulse" />
                {isBN ? "📝 নিখুঁত অপ্টিমাইজড রাইটিং স্টুডিও" : "📝 EYE-FRIENDLY DIGITAL PUBLISHING"}
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-white leading-tight tracking-tight">
                {isBN ? "চোখ-বান্ধব" : "Aesthetic Blog"} <br />
                <span className="text-gradient-orange">{isBN ? "ব্লগ ওয়েবসাইট সলিউশন" : "Publishing Hub"}</span>
              </h1>

              <p className="text-lg md:text-xl text-slate-300 font-sans leading-relaxed tracking-wide font-normal">
                {isBN 
                  ? "আপনার লেখা হোক আকর্ষণীয় ও আরামদায়ক। আমরা রিডিং-অপ্টিমাইজড চমৎকার টাইপোগ্রাফি ফন্ট, ওয়ান-ক্লিক সোশ্যাল ডিস্ট্রিবিউশন ট্রিগার, তাৎক্ষণিক লেখক পরিচিতি এবং ইনফিনিট স্ক্রল ফিড সহ স্বাচ্ছন্দ্যদায়ক ব্লগ ডেভেলপ করি।" 
                  : "Give your readers an elite editorial home. We implement beautifully readable font scaling, direct social bookmark triggers, automatic newsletters, and seamless infinite layout feeds configured to maximize content digestion."}
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-primary-orange">Fluid</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "অনুপম টাইপোগ্রাফি" : "Eye-Friendly"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-zinc-400">Social</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "সোশ্যাল শেয়ারস" : "Shared Loops"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-blue-400">Infinite</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "ইনফিনিট আর্টিকেল ফিড" : "Scroll Feeds"}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Interactive Reader Mode simulator */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative w-full max-w-[420px] rounded-[36px] bg-[#0c0d12]/75 border border-white/5 p-6 flex flex-col justify-between overflow-hidden shadow-[20px_20px_60px_rgba(0,0,0,0.6)] group hover:border-zinc-500/20 transition-all duration-500"
            >
              <div className="absolute -right-20 -top-20 w-60 h-60 bg-zinc-500/10 blur-[60px] rounded-full group-hover:bg-zinc-500/15 transition-all duration-500" />
              
              <div className="relative z-10 flex flex-col space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <span className="text-[10px] font-mono tracking-widest text-zinc-400 font-extrabold uppercase">{isBN ? "ইন্টারেক্টিভ রিডার মোড" : "ACTIVE READING MODE ENGINE"}</span>
                  <Eye size={16} className="text-zinc-400" />
                </div>

                {/* Font Selector buttons */}
                <div className="flex gap-2 bg-white/5 p-1 rounded-xl text-[10px] font-bold">
                  {(["sans", "serif", "mono"] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setSelectedFont(f)}
                      className={`flex-1 py-1.5 rounded-lg text-center cursor-pointer uppercase transition-all duration-300 ${
                        selectedFont === f ? "bg-zinc-600 text-white font-extrabold" : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {f} Font
                    </button>
                  ))}
                </div>

                {/* Typography responsive viewport container */}
                <div className="bg-[#121318]/95 border border-white/5 rounded-2xl p-5 space-y-3 shadow-inner">
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
                    <span>Hasan Sifat // 5 mins read</span>
                    <Bookmark size={12} className="text-primary-orange" />
                  </div>

                  <h4 className="text-md font-bold text-white leading-tight font-display">
                    {isBN ? "“ডিজিটাল ডিজাইনে ফন্ট ও টাইপোগ্রাফির মেলবন্ধন”" : "“The scientific aesthetics behind responsive grid typography.”"}
                  </h4>

                  {/* Active swapper classes */}
                  <p className={`text-slate-300 min-h-[90px] transition-all duration-500 ${typographies[selectedFont].class}`}>
                    {isBN 
                      ? "একটি অসাধারণ ব্লগ সাইটে লেখা পড়ার স্বাচ্ছন্দ্যই হলো আসল কথা। ফন্টের সঠিক মাপ, লাইনের সুন্দর ফাঁক এবং রঙের মানানসই কন্ট্রাস্টই একজন পাঠককে শেষ পর্যন্ত আটকে রাখে।"
                      : "We craft stunningly eye-friendly longform articles. Click between custom fonts to experience how responsive line heights, elegant kerning details, and deep slate background pairings reduce eye-fatigue immediately."}
                  </p>

                  <div className="text-[9px] font-mono text-slate-500 pt-2 border-t border-white/5 flex gap-3 text-right justify-end">
                    <span>{typographies[selectedFont].label} style enabled</span>
                  </div>
                </div>
              </div>

              <div className="text-[10px] text-slate-500 border-t border-white/5 pt-4 mt-4 flex items-center justify-between">
                <span>Optimized Content Scaling</span>
                <span>Editorial Visual Rhythm</span>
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
              <div className="w-10 h-10 rounded-xl bg-zinc-500/10 flex items-center justify-center text-zinc-400 mb-6">
                <BookOpen size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "অপ্টিমাইজড টাইপোগ্রাফি ফন্টস" : "Reading-Optimized Scaling"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "চোখের ক্লান্তি কমাতে রিডিং ফন্টস, নিখুঁত প্যাডিং এবং উপযুক্ত লাইন-স্পেসিং মডিউল যা দীর্ঘ সময় পড়তে সাহায্য করবে।"
                  : "We prioritize balanced letter kerning, dynamic leading bounds, and clean contrast spacing to elevate reading experience."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              01 // READABILITY CONTROL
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
                <Share2 size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "স্বয়ংক্রিয় সোশ্যাল শেয়ার ট্রিগার" : "One-Click Social Sharing"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "ইউজারদের সরাসরি সোশ্যাল সাইটে খবর বা লেখা ওয়ান ক্লিকে কাস্টম কার্ড ডেক সহ কন্টেন্ট সুন্দরভাবে শেয়ার সুবিধা।"
                  : "Seamless social distribution triggers generating custom open-graph card metadata for direct social sharing."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              02 // SHARING VIRALITY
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
                <Settings size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "অটো নিউজলেটার ও ডিস্ট্রিবিউশন" : "Automated Newsletters"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                   ? "নতুন কোনো লেখা পাবলিশ হওয়ার সাথে সাথে আপনার রেজিষ্ট্রার্ড ইমেইল লিস্টে স্বয়ংক্রিয়ভাবে নিউজলেটার পাঠানোর কলাম।"
                   : "Collect subscriber lists natively, automatically triggering newsletter schedules whenever a fresh node is posted."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              03 // AUDIENCE LOOPS
            </span>
          </motion.div>
        </div>

        {/* BOTTOM CALL TO ACTION */}
        <div className="bg-[#090a0f] border border-white/5 rounded-[32px] p-8 md:p-12 text-center max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute right-0 bottom-0 w-[300px] h-[300px] bg-zinc-500/[0.02] blur-[100px] rounded-full pointer-events-none" />
          
          <div className="relative z-10 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
              {isBN ? "আপনার লেখাকে একটি সুন্দর ডিজিটাল রূপ দিতে প্রস্তুত?" : "Unchain Your Publishing Ambitions"}
            </h3>

            <button 
              onClick={() => setShowInquiryForm(true)}
              className="py-4 px-8 rounded-xl bg-primary-orange text-black font-extrabold text-sm hover:bg-white hover:text-black transition-all duration-300 shadow-xl inline-flex items-center gap-2 cursor-pointer"
            >
              {isBN ? "ব্লগ আলোচনা সেশন শুরু করুন" : "Schedule Blog Concept Call"}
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
                  {isBN ? "ব্লগ প্রকল্প আলোচনা" : "Blog Portal Solution Proposal"}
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
                      <h4 className="font-bold text-lg text-white">{isBN ? "ধন্যবাদ! অনুরোধ সাকসেসড।" : "Submitted Successfully!"}</h4>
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
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-zinc-400"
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
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-zinc-400"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "আপনার ব্লগ নিশ বা ধারণা সংক্ষেপে:" : "Blog Categories & Publishing Volume:"}</label>
                      <textarea 
                        name="message"
                        value={formData.message}
                        onChange={handleInquiryChange}
                        rows={3}
                        placeholder={isBN ? "যেমন: টেক ব্লগ বা ব্যক্তিগত চিন্তার রিডিং ওয়েবসাইট..." : "e.g., Personal writing columns with automated email loops..."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-zinc-400 resize-none"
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
                        className="flex-1 py-3 px-4 rounded-xl bg-zinc-600 hover:bg-zinc-700 text-xs font-bold text-white"
                      >
                        {isBN ? "প্রস্তাব পাঠান" : "Submit Proposal"}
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
