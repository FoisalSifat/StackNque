import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  User, 
  CheckCircle2, 
  TrendingUp, 
  Sparkles, 
  Cpu, 
  Layers, 
  Image, 
  Briefcase, 
  Heart, 
  MessageSquare, 
  Clock, 
  Check, 
  Zap,
  PhoneCall
} from "lucide-react";
import { useTranslation } from "../context/LanguageContext";
import { Link } from "react-router-dom";

export const PortfolioDetail = () => {
  const [localLang, setLocalLang] = useState<string>("BN");
  const isBN = localLang === "BN";

  // State for interactive gallery widget simulator!
  const [activeCategory, setActiveCategory] = useState<string>("designs");
  const [showInquiryForm, setShowInquiryForm] = useState<boolean>(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const galleries = {
    designs: [
      { id: 1, title: "Modern Premium Dashboard Layout", scale: "Landing Webapp" },
      { id: 2, title: "Figma Dark Glassmorphism Kit", scale: "Framer Kit" },
    ],
    coding: [
      { id: 3, title: "High-Speed React eCommerce Code", scale: "Vite JS SPA" },
      { id: 4, title: "Custom Webhook Inventory System", scale: "Supabase DB" },
    ]
  };

  const featuresList = [
    { labelEN: "Hero Section with Strong Personal Identity", labelBN: "স্ট্রং পার্সোনাল আইডেন্টিটি সহ আকর্ষণীয় হিরো সেকশন" },
    { labelEN: "About Me (Short but impactful visual story)", labelBN: "অ্যাবাউট মি (সংক্ষিপ্ত অথচ চমৎকার গল্প)" },
    { labelEN: "Skills & Interactive Expertise Showcase Grid", labelBN: "ইন্টারেক্টিভ স্কিল ও টেকনিক্যাল এক্সপার্টাইজ গ্রিড" },
    { labelEN: "Beautiful Project Gallery with detailed Case Studies", labelBN: "ডিটেইলড কেস স্টাডিসমৃদ্ধ ইন্টারঅ্যাক্টিভ প্রোজেক্ট গ্যালারি" },
    { labelEN: "Visual Process Pipeline (Before/After showcases)", labelBN: "ভিজ্যুয়াল কাজের প্রসেস পাইপলাইন (বিফোর/আফটার শোকেস)" },
    { labelEN: "Direct Professional Contact & 'Hire Me' Lead Box", labelBN: "ডাইরেক্ট প্রফেশনাল কন্টাক্ট এবং ইনস্ট্যান্ট 'হায়ার মি' সিস্টেম" },
  ];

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
      
      {/* Background Ambience Core */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none z-0">
        <div className="absolute top-24 left-10 w-[450px] h-[450px] bg-primary-orange/[0.03] blur-[140px] rounded-full" />
        <div className="absolute top-1/3 right-10 w-[550px] h-[550px] bg-violet-500/[0.03] blur-[165px] rounded-full" />
        <div className="absolute bottom-24 left-1/3 w-[500px] h-[500px] bg-emerald-500/[0.02] blur-[140px] rounded-full" />
      </div>

      {/* Breadcrumb & Lang actions bar */}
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
        
        {/* HERO TITLE BLOCK */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-xs font-bold text-violet-400 uppercase tracking-wider">
                <Briefcase size={14} className="animate-pulse" />
                {isBN ? "🎨 ভিজ্যুয়াল শো-রুম ডেভেলপমেন্ট" : "🎨 VISUAL SHOWROOM CREATION"}
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-white leading-tight tracking-tight">
                {isBN ? "পোর্টফোলিও ওয়েবসাইট" : "Portfolio Website"} <br />
                <span className="text-gradient-orange">{isBN ? "ডেভেলপমেন্ট সলিউশন" : "Development"}</span>
              </h1>

              <p className="text-lg md:text-xl text-slate-300 font-sans leading-relaxed tracking-wide font-normal">
                {isBN 
                  ? "Portfolio website হলো আপনার কাজের ডিজিটাল শো-রুম। আপনি ডিজাইনার, ডেভেলপার, ফটোগ্রাফার বা ফ্রিল্যান্সার যেই হোন না কেন—আপনার কাজকে যদি আকর্ষণীয়ভাবে ফুটিয়ে না তুলতে পারেন, তাহলে স্কিল থাকা সত্ত্বেও সুযোগ হাতছাড়া হয়ে যাবে।" 
                  : "A portfolio website is the definitive digital showroom for your skills. In a hyper-competitive space, presentation isn't just decoration—it is everything."}
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-primary-orange">Custom</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "ব্যক্তিগত ব্রান্ডিং" : "Custom Styling"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-violet-400">Story</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "ভিজ্যুয়াল স্টোরিটেলিং" : "Visual Storytelling"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-emerald-400">High</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "কনভার্সন রেট" : "Direct Hiring Focus"}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Area: Interactive Mock Portfolio Showcase */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative w-full max-w-[420px] aspect-square rounded-[36px] bg-[#0c0d12]/60 border border-white/5 p-8 flex flex-col justify-between overflow-hidden shadow-[20px_20px_60px_rgba(0,0,0,0.6)] group hover:border-violet-500/20 transition-all duration-500"
            >
              <div className="absolute -right-20 -top-20 w-60 h-60 bg-violet-500/10 blur-[60px] rounded-full group-hover:bg-violet-500/15 transition-all duration-500" />
              
              <div className="flex items-start justify-between relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 shadow-lg">
                  <User size={28} className="stroke-[2.25]" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-widest bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Showroom Live
                </span>
              </div>

              {/* Mini Interactive Category Filter mockup */}
              <div className="my-6 relative z-10 space-y-3.5">
                <div className="flex gap-2">
                  <button 
                    onClick={() => setActiveCategory("designs")}
                    className={`px-3 py-1 rounded-full text-[10px] font-bold border transition-colors cursor-pointer ${
                      activeCategory === "designs" 
                        ? "bg-violet-500 border-violet-500 text-black" 
                        : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
                    }`}
                  >
                    Designs
                  </button>
                  <button 
                    onClick={() => setActiveCategory("coding")}
                    className={`px-3 py-1 rounded-full text-[10px] font-bold border transition-colors cursor-pointer ${
                      activeCategory === "coding" 
                        ? "bg-violet-500 border-violet-500 text-black" 
                        : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
                    }`}
                  >
                    Coding Units
                  </button>
                </div>

                {/* Animated content card depending on interactive state */}
                <div className="bg-black/40 border border-white/5 rounded-2xl p-4 min-h-[96px] flex flex-col justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeCategory}
                      initial={{ opacity: 0, x: 5 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -5 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-2"
                    >
                      {galleries[activeCategory as "designs" | "coding"].map((item) => (
                        <div key={item.id} className="flex justify-between items-center bg-white/5 border border-white/5 rounded-lg p-2">
                          <span className="text-xs text-white font-medium truncate pr-2">{item.title}</span>
                          <span className="text-[9px] font-mono text-violet-400 bg-violet-400/10 px-1.5 py-0.5 rounded uppercase font-bold shrink-0">{item.scale}</span>
                        </div>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              <div className="flex justify-between items-center relative z-10 text-[11px] text-slate-500 border-t border-white/5 pt-4">
                <div className="flex items-center gap-1.5">
                  <Cpu size={12} className="text-slate-400" />
                  <span>Framer Motions</span>
                </div>
                <span>Modern Presentation Layer</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* BRUTALIST COPY BLOCKS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 bg-gradient-to-br from-[#0c0d12]/90 to-violet-950/[0.15] border border-violet-500/20 rounded-[32px] hover:border-violet-500/40 transition-all duration-300 flex flex-col justify-between shadow-[0_15px_30px_rgba(139,92,246,0.03)]"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400 mb-6">
                <Cpu size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "ভিজ্যুয়াল স্টোরিটেলিং" : "Visual Storytelling"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "আমরা সাধারণ পোর্টফোলিওর মতো ইমেজ জড়ো করি না। প্রতিটি প্রজেক্টকে এমনভাবে ডিজাইন করা হয় যা শুধু ছবি না হয়ে আপনার প্রফেশনালিজমের অনন্য গল্প হয়ে ওঠে।"
                  : "We reject typical cookie-cutter template galleries. Every project is configured to present a clear case study showing problems, architecture, and results."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              01 // SHOWROOM DESIGN
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 bg-gradient-to-br from-[#0c0d12]/90 to-orange-950/[0.15] border border-orange-500/20 rounded-tr-[48px] rounded-bl-[48px] hover:border-orange-500/40 transition-all duration-300 flex flex-col justify-between shadow-[0_15px_30px_rgba(249,115,22,0.03)]"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-primary-orange mb-6">
                <Layers size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "প্রতিযোগিতায় শীর্ষে থাকা" : "Differentiate Instantly"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "ফ্রিল্যান্স মার্কেটপ্লেস বা সোশ্যাল মিডিয়ায় প্রতিযোগিতা অত্যন্ত বেশি। একটি নিজস্ব পোর্টফোলিও ওয়েবসাইট আপনাকে মুহূর্তে সবার থেকে আলাদা ও স্ট্যান্ড আউট করে।"
                  : "Freelance platforms and social rails are flooded with noise. An independent web domain represents top-tier professionalism and allows you to demand higher rates."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              02 // UNMATCHED AUTHORITY
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 bg-gradient-to-br from-[#0c0d12]/90 to-emerald-950/[0.15] border border-emerald-500/20 rounded-tl-[48px] rounded-br-[48px] hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between shadow-[0_15px_30px_rgba(16,185,129,0.03)] md:col-span-2 lg:col-span-1"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-6">
                <Heart size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "রেজাল্টস নিয়ে কথা বলা" : "Focused on Conversion"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "কাস্টমার বা ক্লায়েন্ট আপনার কাজকে চয়েস করে শুধুমাত্র ফার্স্ট ইমপ্রেশন দিয়ে। আমাদের নির্মিত পোর্টফোলিও 'হায়ার মি' বা ডাইরেক্ট লিড পেতে ভূমিকা রাখে।"
                  : "We place intuitive contact forms and direct email links directly within the visual frame, allowing potential partners to connect with you instantly."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] group-hover:text-[#666] transition-colors mt-8 uppercase block">
              03 // DIRECT CONVERSABILITY
            </span>
          </motion.div>
        </div>

        {/* DETAILED LAYOUT ELEMENTS SPEC LIST */}
        <div className="mb-24 bg-[#090a0f] border border-white/5 rounded-[32px] p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
                {isBN ? "একটি পোর্টফোলিও ওয়েবসাইটে যা থাকবে" : "The Core Blueprint Setup"}
              </h3>
              
              <p className="text-sm text-slate-400">
                {isBN 
                  ? "প্রতিটি সেকশনকে এমনভাবে ডিজাইন ও সাজানো হয় যাতে করে কোনো ভিজিটর বের হয়ে না গিয়ে বরং আপনার স্কিলের প্রতি মুগ্ধ হন ও সরাসরি কন্টাক্ট করেন:" 
                  : "We optimize the interface with seamless components, reducing clutter while maximizing visual storytelling appeal:"}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {featuresList.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 bg-black/30 border border-white/5 p-4 rounded-xl">
                    <CheckCircle2 size={16} className="text-violet-400 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-slate-300 leading-snug">{isBN ? feature.labelBN : feature.labelEN}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Conversive Quote Card right */}
            <div className="lg:col-span-5 bg-gradient-to-br from-violet-500/5 to-orange-500/5 border border-white/10 rounded-2xl p-8 space-y-6 relative overflow-hidden">
              <div className="absolute right-0 bottom-0 w-32 h-32 bg-violet-400/5 blur-2xl pointer-events-none" />
              
              <h4 className="text-lg font-bold font-display text-white">
                {isBN ? "কাজ দেখানোর সেরা মাধ্যম" : "Presentation is Everything"}
              </h4>

              <p className="text-xs text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "আজকের ডিজিটাল বিশ্বে শুধু দক্ষতা থাকাই যথেষ্ট নয়; দক্ষতাকে চমৎকার ও পরিশীলিত ফ্রেমে ফুটিয়ে তোলাই হলো ক্লায়েন্ট আকর্ষণের মূল সিক্রেট।" 
                  : "In a digital workflow context, skill alone is never enough—proper design presentation and narrative is what clinches the target deals."}
              </p>

              <div className="border-t border-white/5 pt-4 space-y-4">
                <button 
                  onClick={() => setShowInquiryForm(true)}
                  className="w-full py-3.5 px-4 rounded-xl bg-violet-500 hover:bg-violet-600 font-bold text-xs text-black hover:text-white transition-all text-center flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  <PhoneCall size={14} />
                  {isBN ? "আপনার পোর্টফোলিও বুকিং করুন" : "Get Your Portfolio Blueprint"}
                </button>
                <div className="text-[10px] text-center text-slate-500">
                  {isBN ? "২৪ ঘণ্টার মধ্যে ডেমো সাজাতে আমাদের কল করুন" : "Consult with our designers in 24 hours"}
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Lead Form Popup Dialog Modal */}
        <AnimatePresence>
          {showInquiryForm && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-md"
            >
              <motion.div 
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="relative w-full max-w-md bg-[#0d0e12] border border-white/10 rounded-[28px] p-8 shadow-2xl overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/5 blur-3xl pointer-events-none" />
                
                <h3 className="text-xl sm:text-2xl font-display font-black text-white mb-2">
                  {isBN ? "পোর্টফোলিও ডিজাইন শুরু করুন" : "Let's Showcase Your Skills"}
                </h3>
                <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                  {isBN 
                    ? "আপনার কাজের ধরণ, স্কিল ভলিউম এবং কাস্টম পছন্দ নিয়ে একটি অনন্য শো-রুম তৈরি করতে আপনার কন্টাক্ট ডিটেইলস সাবমিট করুন।" 
                    : "Fill in your profile summary. Our core expert developers will coordinate with you to craft a modern visual portfolio card."}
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
                      <h4 className="font-bold text-lg text-white">{isBN ? "অনুরোধ সাকসেসফুল!" : "Submission Succeeded!"}</h4>
                      <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                        {isBN ? "অশেষ ধন্যবাদ! আমাদের সার্ভিস টপ-কোর ইন্টারেক্ট টিম খুব শীঘ্রই আপনার সাথে কথা বলবে।" : "Thank you. Our creative design specialist has been queued to follow up."}
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "আপনার নাম / পেশা:" : "Your Name / Profession:"}</label>
                      <input 
                        type="text" 
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleInquiryChange}
                        placeholder={isBN ? "যেমন: আরিফ রহমান" : "e.g., Arif Rahman"}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-violet-400 transition-colors"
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
                        placeholder={isBN ? "যেমন: 018XXXXXXXX" : "e.g., +880 18..."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-violet-400 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "আপনার কাজের ধরণ বা পছন্দের ডিজাইন আইডিয়া:" : "Tell Us About Your Work & Design Ideas:"}</label>
                      <textarea 
                        name="message"
                        value={formData.message}
                        onChange={handleInquiryChange}
                        rows={3}
                        placeholder={isBN ? "যেমন: আমি ফ্যাশন ডিজাইনার ও ফটোগ্রাফার হিসেবে পোর্টফোলিও করতে চাই..." : "e.g., I need visual image grids with a minimalistic dark style..."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-violet-400 transition-colors resize-none"
                      />
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button 
                        type="button" 
                        onClick={() => setShowInquiryForm(false)}
                        className="flex-1 py-3 px-4 rounded-xl bg-white/5 border border-white/10 text-xs font-semibold text-slate-400 hover:text-white hover:bg-white/10 transition-all text-center"
                      >
                        {isBN ? "বাতিল" : "Cancel"}
                      </button>
                      <button 
                        type="submit" 
                        className="flex-1 py-3 px-4 rounded-xl bg-violet-500 hover:bg-violet-600 text-xs font-bold text-black hover:text-white transition-all text-center shadow-lg"
                      >
                        {isBN ? "মকআপ বুকিং পাঠান" : "Book Custom Demo"}
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* FOOTER CORE REFLECTION */}
        <div className="border-t border-white/5 pt-16 max-w-4xl mx-auto text-center space-y-4">
          <span className="text-[11px] font-mono tracking-[0.2em] text-[#444] block">💡 OUR CORE BELIEF // আমাদের লক্ষ্য</span>
          <p className="text-md sm:text-lg text-gradient-orange font-bold font-display italic">
            {isBN 
              ? "“আমরা বিশ্বাস করি—একটি ভালো ওয়েবসাইট শুধু একটি ডিজাইন না, এটা একটি প্রফেশনাল বিজনেস গ্রোথ ইঞ্জিন।”" 
              : "“We believe a great website isn't design alone; it is a serious business growth engine.”"}
          </p>
        </div>

      </div>
    </div>
  );
};
