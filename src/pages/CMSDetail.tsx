import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  Database, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Check, 
  Cpu,
  Layers,
  Terminal,
  RefreshCw,
  Zap,
  Globe
} from "lucide-react";
import { Link } from "react-router-dom";

export const CMSDetail = () => {
  const [localLang, setLocalLang] = useState<string>("BN");
  const isBN = localLang === "BN";

  // Build compiler simulator states
  const [cmsHeader, setCmsHeader] = useState<string>("Carlayy Carbon Fiber");
  const [buildLogs, setBuildLogs] = useState<string[]>([]);
  const [isCompiling, setIsCompiling] = useState<boolean>(false);
  const [compileSuccess, setCompileSuccess] = useState<boolean>(false);

  const [showInquiryForm, setShowInquiryForm] = useState<boolean>(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const triggerBuild = () => {
    if (isCompiling) return;
    setIsCompiling(true);
    setCompileSuccess(false);
    setBuildLogs([]);

    const logSteps = [
      "Initializing Headless CI Pipeline...",
      "Syncing schema with PostgreSQL database...",
      `Processing markdown nodes for: "${cmsHeader}"`,
      "Optimizing global media assets & WebP convert...",
      "Pushing static blocks to Edge Cloudflare CDN...",
      "Build successfully pushed! Status: 200 OK"
    ];

    logSteps.forEach((log, idx) => {
      setTimeout(() => {
        setBuildLogs(prev => [...prev, log]);
        if (idx === logSteps.length - 1) {
          setIsCompiling(false);
          setCompileSuccess(true);
        }
      }, (idx + 1) * 600);
    });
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
        <div className="absolute top-20 left-10 w-[450px] h-[450px] bg-orange-500/[0.04] blur-[140px] rounded-full" />
        <div className="absolute top-1/4 right-10 w-[550px] h-[550px] bg-amber-500/[0.03] blur-[160px] rounded-full" />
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
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-orange-600/10 border border-orange-600/20 text-xs font-bold text-orange-400 uppercase tracking-wider">
                <Database size={14} className="animate-pulse" />
                {isBN ? "⛓️ হেডলেস আর্কিটেকচার ও সিএমএস কন্ট্রোল" : "⛓️ DECOUPLED HEADLESS INSTANT ENGINE"}
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-white leading-tight tracking-tight">
                {isBN ? "হেডলেস ও গ্লোবাল" : "Headless CMS"} <br />
                <span className="text-gradient-orange">{isBN ? "সিএমএস সলিউশনস" : "Dynamic Layouts"}</span>
              </h1>

              <p className="text-lg md:text-xl text-slate-300 font-sans leading-relaxed tracking-wide font-normal">
                {isBN 
                  ? "আপনার ব্যবসায়ের ডেটা কনটেন্টকে করুন ১০০% মডুলার। কাস্টম হেডলেস নোড আর্কিটেকচার, ট্রাফিকের বিশাল প্রেসারেও অটো-ইমেজ অপ্টিমাইজেশন এবং গ্লোবাল এজ পুশেস নিয়ে আপনার এডিটরদের দিন চমৎকার ক্লিক-টু-পাবলিশ অভিজ্ঞতা।" 
                  : "Separate content management from frontend delivery. We build robust headless websites paired with lightweight administrative hubs, auto image conversion, and direct Cloudflare static deploys."}
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-primary-orange">CDN edge</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "গ্লোবাল এজ লোড" : "Global Pushes"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-orange-400">Next.js</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "হেডলেস কোর" : "Static Engine"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-blue-400">Opt.</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "অটো মিডিয়া কম্প্রেশন" : "WebP Compression"}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Interactive build compiler simulator */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative w-full max-w-[420px] rounded-[36px] bg-[#0c0d12]/75 border border-white/5 p-6 flex flex-col justify-between overflow-hidden shadow-[20px_20px_60px_rgba(0,0,0,0.6)] group hover:border-orange-500/20 transition-all duration-500"
            >
              <div className="absolute -right-20 -top-20 w-60 h-60 bg-orange-500/10 blur-[60px] rounded-full group-hover:bg-orange-500/15 transition-all duration-500" />
              
              <div className="relative z-10 flex flex-col space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <span className="text-[10px] font-mono tracking-widest text-[#666] font-extrabold uppercase">{isBN ? "হেডলেস স্ট্যাটিক সাইট কম্পাইলার" : "STATIC SITE BUILD PIPELINE"}</span>
                  <Terminal size={16} className="text-orange-400" />
                </div>

                {/* Input Text Box */}
                <div className="space-y-1.5">
                  <label className="text-[9px] uppercase font-bold text-slate-400 block tracking-wide">{isBN ? "টাইটেল ডিক্লেয়ার করুন:" : "Publish Custom Article Title:"}</label>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={cmsHeader}
                      onChange={(e) => setCmsHeader(e.target.value)}
                      className="flex-1 bg-[#121318] border border-white/5 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-orange-500"
                      placeholder="Type header..."
                    />
                    <button
                      onClick={triggerBuild}
                      className="px-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-black font-extrabold text-xs flex items-center justify-center cursor-pointer"
                    >
                      {isCompiling ? <RefreshCw size={14} className="animate-spin" /> : <Zap size={14} />}
                    </button>
                  </div>
                </div>

                {/* Terminal logs viewer */}
                <div className="bg-black/80 rounded-2xl p-4 font-mono text-[10px] text-slate-400 min-h-[140px] border border-white/5 space-y-1 block relative overflow-y-auto">
                  {buildLogs.length === 0 && (
                    <div className="text-slate-600 italic mt-12 text-center select-none">{isBN ? "টাইটেল লিখে জ্যাপ বাটনে ক্লিক করুন" : "Type a header title and hit trigger build"}</div>
                  )}
                  {buildLogs.map((log, idx) => (
                    <div key={idx} className={idx === buildLogs.length - 1 ? "text-orange-400 font-bold" : "text-slate-400"}>
                      &gt; {log}
                    </div>
                  ))}

                  {compileSuccess && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute right-3 bottom-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded text-[8px] font-bold"
                    >
                      LIVE CDN
                    </motion.div>
                  )}
                </div>
              </div>

              <div className="text-[10px] text-slate-500 border-t border-white/5 pt-4 mt-4 flex items-center justify-between font-mono">
                <span>Vite-Static Bundle Config</span>
                <span>Incremental Node Compile</span>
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
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-primary-orange mb-6">
                <Layers size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "হেডলেস ডিকাপল্ড কোর" : "Decoupled Headless Core"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "ফ্রন্টএন্ড এবং ব্যাকএন্ড আলাদা রেখে অত্যন্ত নিরাপদ উপায়ে স্পিড নিশ্চিত করার আধুনিক হেডলেস সমাধান।"
                  : "Ensure maximum safety by separating publishing interfaces from actual visitor rendering scopes."}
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
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 mb-6">
                <Cpu size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "স্বয়ংক্রিয়া ইমেজ অপ্টিমাইজেশন" : "Responsive Asset Compression"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "এডিটররা বড় সাইজের ছবি আপলোড করলেও সিআই পাইপলাইন ছবিগুলো নিখুঁত কম্প্রেশন ও রি-সাইজ করে ডেলিভার করবে।"
                  : "Any high-res photograph uploaded is instantly compressed to eye-safe lightweight WebP extensions dynamically."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              02 // OPTIMIZATION VALVE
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
                <Globe size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "গ্লোবাল এজ সিডিএন পুশেস" : "Static Edge CDN Synches"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                 {isBN 
                   ? "যেই দেশ বা প্রান্ত থেকেই কাস্টমার ক্লিক করুক না কেন, কাছাকাছি এজ নোড থেকে কন্টেন্ট লোড হবে নিমিষেই।"
                   : "Deploy contents instantly down to worldwide servers. Minimizes network requests latency."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              03 // VALUED PERFORMANCE
            </span>
          </motion.div>
        </div>

        {/* BOTTOM CALL TO ACTION */}
        <div className="bg-[#090a0f] border border-white/5 rounded-[32px] p-8 md:p-12 text-center max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute right-0 bottom-0 w-[300px] h-[300px] bg-orange-500/[0.02] blur-[100px] rounded-full pointer-events-none" />
          
          <div className="relative z-10 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
              {isBN ? "আপনার ব্যবসায়িক কন্টেন্টকে সর্বোচ্চ গতিশীল করতে প্রস্তুত?" : "Modernize Content Infrastructure Now"}
            </h3>

            <button 
              onClick={() => setShowInquiryForm(true)}
              className="py-4 px-8 rounded-xl bg-primary-orange text-black font-extrabold text-sm hover:bg-white hover:text-black transition-all duration-300 shadow-xl inline-flex items-center gap-2 cursor-pointer"
            >
              {isBN ? "কন্টেন্ট ম্যানেজার ডেমো আলোচনা সেশন নিন" : "Schedule CMS Architecture Call"}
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
                  {isBN ? "সিএমএসপ্রজেক্ট আলোচনা সেশন" : "CMS Solution Proposal"}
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
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500"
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
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "আপনার সিএমএস ধারণা ও লক্ষ্য সংক্ষেপে:" : "CMS Schema & Decoupled Goals:"}</label>
                      <textarea 
                        name="message"
                        value={formData.message}
                        onChange={handleInquiryChange}
                        rows={3}
                        placeholder={isBN ? "যেমন: নিউজ পোর্টাল বা প্রোডাক্ট ম্যানেজমেন্ট কন্টেন্ট এডমিন..." : "e.g., Dynamic product manager decoupling static nodes down to Cloudflare..."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500 resize-none"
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
                        className="flex-1 py-3 px-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-xs font-bold text-slate-900 hover:text-white"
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
