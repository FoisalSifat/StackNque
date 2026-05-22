import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  Newspaper, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Check, 
  Zap,
  TrendingUp,
  Layout,
  Share2,
  Cpu,
  Terminal,
  Gauge
} from "lucide-react";
import { Link } from "react-router-dom";

export const NewsPortalDetail = () => {
  const [localLang, setLocalLang] = useState<string>("BN");
  const isBN = localLang === "BN";

  // State configurations values
  const [activeTab, setActiveTab] = useState<"amp" | "isg" | "cache">("isg");
  const [showInquiryForm, setShowInquiryForm] = useState<boolean>(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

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
        <div className="absolute top-20 left-10 w-[450px] h-[450px] bg-emerald-500/[0.04] blur-[140px] rounded-full" />
        <div className="absolute top-1/4 right-10 w-[550px] h-[550px] bg-teal-500/[0.03] blur-[160px] rounded-full" />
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
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                <Newspaper size={14} className="animate-pulse" />
                {isBN ? "🗞️ গতিশীল অনলাইন গণমাধ্যম প্ল্যাটফর্ম" : "🗞️ EXPERT PUBLISHING INFRASTRUCTURE"}
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-white leading-tight tracking-tight">
                {isBN ? "স্পিড-অপ্টিমাইজড" : "Next-Gen" } <br />
                <span className="text-gradient-orange">{isBN ? "নিউজ পোর্টাল সলিউশন" : "News Portal Solution"}</span>
              </h1>

              <p className="text-lg md:text-xl text-slate-300 font-sans leading-relaxed tracking-wide font-normal">
                {isBN 
                  ? "এক সেকেন্ড বিলম্বেও হাজারো পাঠক হারতে পারেন। আমরা ইনস্ট্যান্ট-লোডিং নিউজ পোর্টাল ও ব্লগ সাইট তৈরি করি যা গুগল সার্চে দ্রুত র‍্যাংক করে, সোশ্যাল ট্রাফিকের বিশাল লোড সহজে সামলায় এবং কাস্টম বিজ্ঞাপন প্লেসমেন্টের সুবিধা দেয়।" 
                  : "A fraction of a second delay drops global engagement. We build news platforms designed to serve millions of impressions with sub-second page performance, SEO priority, and flexible ad controls."}
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-primary-orange">98+</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "লাইটহাউস স্কোর" : "Lighthouse Speed"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-emerald-400">AMP</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "ইনস্ট্যান্ট লোড" : "Mobile Speed"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-blue-400">Smart</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "বিজ্ঞাপন প্লেসমেন্ট" : "Ad Integration"}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Interactive performance panel right */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative w-full max-w-[420px] aspect-square rounded-[36px] bg-[#0c0d12]/60 border border-white/5 p-8 flex flex-col justify-between overflow-hidden shadow-[20px_20px_60px_rgba(0,0,0,0.6)] group hover:border-emerald-500/20 transition-all duration-500"
            >
              <div className="absolute -right-20 -top-20 w-60 h-60 bg-emerald-500/10 blur-[60px] rounded-full group-hover:bg-emerald-500/15 transition-all duration-500" />
              
              <div className="flex items-start justify-between relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shadow-lg">
                  <Gauge size={28} className="stroke-[2.25]" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Edge CDN Live
                </span>
              </div>

              {/* Server response simulator */}
              <div className="space-y-4 my-6 relative z-10">
                <div className="bg-black/40 border border-white/5 rounded-2xl p-4">
                  <div className="text-[10px] font-mono tracking-wider text-emerald-400 uppercase mb-2">{isBN ? "সার্ভার লোড পারফরম্যান্স" : "Server Load Benchmark"}</div>
                  <div className="flex items-center justify-between text-xs text-slate-300 mb-1.5">
                    <span>{isBN ? "আমাদের ডিজাইন (Edge Hybrid):" : "Our Engineered Speed:"}</span>
                    <span className="font-mono text-emerald-400 font-bold">120ms</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden mb-3">
                    <div className="w-[92%] h-full bg-emerald-500" />
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-300 mb-1.5">
                    <span>{isBN ? "সাধারণ ডিজাইন (Standard WP):" : "Standard WP Setup:"}</span>
                    <span className="font-mono text-red-400 font-bold">2.4 seconds</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="w-[30%] h-full bg-red-400" />
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center relative z-10 text-[11px] text-slate-500 border-t border-white/5 pt-4">
                <span>Next.js / Gatsby Engine</span>
                <span>Sub-second Server Response</span>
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
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-6">
                <Zap size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "অত্যন্ত দ্রুত পেজ লোডিং" : "Instant Static Rendering"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "Edge Caching ও Static Site Generation প্রযুক্তির ইউনিক মিশেল, যা যেকোনো মোবাইল ব্রাউজারে বিদ্যুত গতিতে পেজ রেন্ডার করবে।"
                  : "Using edge rendering setups to render news articles instantly on any portable browser device, minimizing user bounce rates."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-slate-600 mt-8 uppercase block">
              01 // VELOCITY CORE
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
                <Layout size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "স্মার্ট ক্যাটাগরি ও ফিল্টারিং" : "Smart Categorical Navigation"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "সহজ এডিটিং মডুলার প্যানেল ও ইনস্ট্যান্ট সার্চ ফিচার। ইউজার সহজেই খবর বা ট্যাগ ফিল্টার করে যেকোনো পাতায় যেতে পারবে।"
                  : "Smooth client-side routing allowing visitors to filter trending categories and search topics with zero load lag."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-slate-600 mt-8 uppercase block">
              02 // STRUCTURE & UX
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
                <TrendingUp size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "স্মার্ট বিজ্ঞাপন ম্যানেজমেন্ট" : "Optimized Ad Placers"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "গুগল অ্যাডসেন্স বা কাস্টম স্পন্সর ব্যানার সুবিধাজনক স্থানে বসানোর ইন্টিগ্রেটেড স্লটস যা সর্বাধিক ক্লিপ রেট বজায় রাখবে।"
                  : "Pre-designed dynamic spaces to easily inject AdSense or proprietary partner graphics, generating reliable CTR without degrading UI aesthetics."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-slate-600 mt-8 uppercase block">
              03 // REVENUE BOOST
            </span>
          </motion.div>
        </div>

        {/* MODULE SPECIFICATIONS */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs uppercase font-extrabold tracking-[0.3em] text-slate-500 mb-3">{isBN ? "ফিচার সূচী" : "PORTAL MODULE SUITE"}</h2>
            <h3 className="text-3xl md:text-4xl font-display font-black text-white">{isBN ? "পাবলিশিংয়ের আধুনিক ফিচার" : "Maximum Control Over Every Pixel"}</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px]">
              <span className="font-mono text-xs font-bold text-emerald-400 select-none">MEMBER 01</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "এডিটর-বান্ধব প্যানেল" : "Rich-text Admin Desk"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "সহজে খবর ড্রাফট করা, ছবি গ্যালারি যুক্ত করা এবং কাস্টম লেআউটে পাবলিশ করার ফিচার।" : "Simple media uploads, live content editing, categorization, and publication timing."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px]">
              <span className="font-mono text-xs font-bold text-emerald-400 select-none">MEMBER 02</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "লাইভ ব্রেকিং স্লাইডার" : "Instant News Flash"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "হেডলাইন্স প্রচারের চমৎকার স্ক্রল এফেক্ট স্লাইডার ও সামাজিক যোগাযোগ সাইটে দ্রুত শেয়ার করার বাটন।" : "Keep your readers engaged with live updating banners and single-click social share anchors."}</p>
            </div>

            <div className="bg-[#0b0c10]/40 border border-white/5 p-6 rounded-[20px]">
              <span className="font-mono text-xs font-bold text-emerald-400 select-none">MEMBER 03</span>
              <h4 className="text-lg font-bold font-display text-slate-100 mt-3 mb-2">{isBN ? "অ্যাডভান্সড এসইও টুলস" : "Auto-Injected Index Metadata"}</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">{isBN ? "প্রতিটি লেখার টাইটেল, মেটা ডেসক্রিপশন এবং স্কিমা ফ্রেম যা গুগলে খবর আসতে সাহায্য করে।" : "Auto schemas, dynamic sitemap creation, web-manifest settings structured out of the box."}</p>
            </div>
          </div>
        </div>

        {/* BOTTOM CALL TO ACTION */}
        <div className="bg-[#090a0f] border border-white/5 rounded-[32px] p-8 md:p-12 text-center max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute right-0 bottom-0 w-[300px] h-[300px] bg-emerald-500/[0.02] blur-[100px] rounded-full pointer-events-none" />
          
          <div className="relative z-10 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
              {isBN ? "আপনার পোর্টালকে সর্বোচ্চ স্পিডে নিয়ে যেতে প্রস্তুত?" : "Ready to Build Your News Empire?"}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
              {isBN 
                ? "আমাদের এক্সপার্ট ও অত্যন্ত দ্রুত নিউজ পোর্টাল দিয়ে আপনার বিশ্বস্ত পাঠক সমাজ ও রেভিনিউ বাড়াতে আজই আলোচনা করুন।" 
                : "Submit details about your news channel, regional target, or local blog. Let's design a high-converting layout together."}
            </p>

            <button 
              onClick={() => setShowInquiryForm(true)}
              className="py-4 px-8 rounded-xl bg-primary-orange text-black font-extrabold text-sm hover:bg-white hover:text-black transition-all duration-300 shadow-xl inline-flex items-center gap-2 cursor-pointer"
            >
              {isBN ? "একটি নিউজ পোর্টাল কনসালটেশন বুক করুন" : "Schedule News Portal Project Call"}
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
                  {isBN ? "পোর্টাল প্রকল্প আলোচনা" : "News Portal Inquiry"}
                </h3>
                <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                  {isBN 
                    ? "আপনার কন্টাক্ট ইনফরমেশন এবং প্রয়োজনীয় মডিউলের তথ্য এখানে শেয়ার করুন।" 
                    : "Fill in the details below. Our development lead will prepare a layout blueprint for your review."}
                </p>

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
                      <h4 className="font-bold text-lg text-white">{isBN ? "গাইড সাবমিট করা হয়েছে!" : "Request Succeeded!"}</h4>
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
                        placeholder={isBN ? "যেমন: হাসান সিফাত" : "e.g., Hasan Sifat"}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-400 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "মোবাইল / হোয়াটসঅ্যাপ নাম্বার:" : "Mobile / WhatsApp Number:"}</label>
                      <input 
                        type="tel" 
                        required
                        name="phone"
                        value={formData.phone}
                        onChange={handleInquiryChange}
                        placeholder="+880"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-400 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "পোর্টালের প্রকার ও ধারণা:" : "Target Scope & Categories:"}</label>
                      <textarea 
                        name="message"
                        value={formData.message}
                        onChange={handleInquiryChange}
                        rows={3}
                        placeholder={isBN ? "যেমন: খেলাধুলা বা অনলাইন পত্রিকার জন্য কাস্টম লেআউট..." : "e.g., Regional daily newspaper with instant offline app support..."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-400 transition-colors resize-none"
                      />
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button 
                        type="button" 
                        onClick={() => setShowInquiryForm(false)}
                        className="flex-1 py-3 px-4 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-slate-400 hover:text-white"
                      >
                        {isBN ? "বাতিল" : "Cancel"}
                      </button>
                      <button 
                        type="submit" 
                        className="flex-1 py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-xs font-bold text-black hover:text-white transition-all shadow-lg"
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
