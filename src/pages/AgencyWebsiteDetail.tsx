import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  Rocket, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Check, 
  Percent,
  Coins,
  ChevronRight,
  TrendingUp,
  FileText
} from "lucide-react";
import { Link } from "react-router-dom";

export const AgencyWebsiteDetail = () => {
  const [localLang, setLocalLang] = useState<string>("BN");
  const isBN = localLang === "BN";

  // ROI Calculator states
  const [traffic, setTraffic] = useState<number>(5000);
  const [convRate, setConvRate] = useState<number>(2.5); // e.g. 2.5%
  const [dealValue, setDealValue] = useState<number>(1500); // e.g. $1500
  
  const [showInquiryForm, setShowInquiryForm] = useState<boolean>(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Compute stats
  const estimatedLeads = Math.round((traffic * convRate) / 100);
  const potentialRevenue = estimatedLeads * dealValue;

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
        <div className="absolute top-20 left-10 w-[450px] h-[450px] bg-sky-500/[0.04] blur-[140px] rounded-full" />
        <div className="absolute top-1/4 right-10 w-[550px] h-[550px] bg-indigo-500/[0.03] blur-[160px] rounded-full" />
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
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-xs font-bold text-indigo-400 uppercase tracking-wider">
                <Rocket size={14} className="animate-pulse" />
                {isBN ? "🚀 প্রিমিয়াম ক্লায়েন্ট কনভার্শন বুস্টার" : "🚀 HIGH-CONVERTING INBOUND BLUEPRINT"}
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-white leading-tight tracking-tight">
                {isBN ? "লাক্সারি এজেন্সি" : "Premium Agency"} <br />
                <span className="text-gradient-orange">{isBN ? "কর্পোরেট রিলেশন ওয়েবসাইট" : "B2B Marketing Hub"}</span>
              </h1>

              <p className="text-lg md:text-xl text-slate-300 font-sans leading-relaxed tracking-wide font-normal">
                {isBN 
                  ? "সাধারণ ওয়েবসাইট নয়—আপনার এজেন্সির কাজের প্রুফ, মডুলার ভ্যালু গ্রিড এবং রূপান্তর উন্মুখ ডায়াগনস্টিক ফর্ম সহ এমন এজেন্সি ওয়েবসাইট তৈরি করি যা হাই-টিকিট ক্লায়েন্ট বা বি২বি (B2B) লিড টানতে সক্ষম।" 
                  : "Stop losing high-intent incoming leads. We engineer agency platforms centered on beautiful project cases, smart values grids, interactive pricing, and customized diagnostics inquiry pipelines."}
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-primary-orange">3x</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "বেশি কনভার্সন রেট" : "Conversion Boost"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-emerald-400">Cases</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "ডাইনামিক কেস স্টাডি" : "Proof Showcases"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-blue-400">Smart</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "ডায়াগনস্টিক ফর্মস" : "Inbound Funnels"}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Interactive Lead Yield Calculator */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative w-full max-w-[420px] rounded-[36px] bg-[#0c0d12]/75 border border-white/5 p-6 flex flex-col justify-between overflow-hidden shadow-[20px_20px_60px_rgba(0,0,0,0.6)] group hover:border-indigo-500/20 transition-all duration-500"
            >
              <div className="absolute -right-20 -top-20 w-60 h-60 bg-indigo-500/10 blur-[60px] rounded-full group-hover:bg-indigo-500/15 transition-all duration-500" />
              
              <div className="relative z-10 flex flex-col space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <span className="text-[10px] font-mono tracking-widest text-indigo-400 font-extrabold uppercase">{isBN ? "লিড এবং আরওআই ক্যালকুলেটর" : "INBOUND ROI SCIENTIFIC METER"}</span>
                  <Coins size={16} className="text-indigo-400 animate-pulse" />
                </div>

                {/* Range Sliders Controls */}
                <div className="space-y-3 bg-[#121318]/90 border border-white/5 rounded-2xl p-4">
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-mono text-slate-400">
                      <span>{isBN ? "ভিজিটর (মাসে):" : "Est. Monthly Target Traffic:"}</span>
                      <span className="font-bold text-white">{traffic}</span>
                    </div>
                    <input 
                      type="range" 
                      min="1000" 
                      max="20000" 
                      step="500"
                      value={traffic}
                      onChange={(e) => setTraffic(Number(e.target.value))}
                      className="w-full accent-indigo-500 cursor-pointer h-1 rounded"
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-mono text-slate-400">
                      <span>{isBN ? "কনভার্সন রেট (%):" : "Est. Conversion Rate:"}</span>
                      <span className="font-bold text-white">{convRate}%</span>
                    </div>
                    <input 
                      type="range" 
                      min="0.5" 
                      max="10" 
                      step="0.1"
                      value={convRate}
                      onChange={(e) => setConvRate(Number(e.target.value))}
                      className="w-full accent-indigo-500 cursor-pointer h-1 rounded"
                    />
                  </div>

                  {/* Calculations Render */}
                  <div className="grid grid-cols-2 gap-2 pt-3 border-t border-white/5 font-mono text-center">
                    <div className="bg-white/5 rounded-lg p-2">
                      <div className="text-[8px] text-slate-500 uppercase">{isBN ? "সম্ভাব্য লিডস" : "Yielded Leads"}</div>
                      <div className="text-sm font-black text-white mt-0.5">{estimatedLeads} / mo</div>
                    </div>
                    <div className="bg-indigo-500/10 rounded-lg p-2 border border-indigo-500/20">
                      <div className="text-[8px] text-indigo-400 uppercase">{isBN ? "রেভিনিউ ভ্যালু" : "Potential Pipeline"}</div>
                      <div className="text-sm font-black text-white mt-0.5">${potentialRevenue.toLocaleString()}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-[10px] text-slate-500 border-t border-white/5 pt-4 mt-4 flex items-center justify-between">
                <span>Enterprise Agency Standards</span>
                <span>Optimized Lead Pipelines</span>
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
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-6">
                <FileText size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "ডায়নামিক ইন্টারেক্টিভ কেস স্টাডি" : "High-Impact Case Grid"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "আপনার করা সফল প্রজেক্টগুলোর হাইলাইটস, গ্যালারি ও ক্লায়েন্ট টেস্টিমোনিয়াল ফুটিয়ে তোলার জন্য একটি রিচ এডিটোরিয়াল স্পেস।"
                  : "Stunning showcases detailing diagnostic milestones, KPIs reached, and visual slider highlights representing corporate mastery."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              01 // TRUST SIGNALS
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
                <TrendingUp size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "কাস্টম ডায়াগনস্টিক কুয়েরি ফর্ম্স" : "Customized Diagnostic Funnels"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                   ? "ক্লায়েন্টের নির্দিষ্ট বাজেট, বিজনেস টার্গেট এবং প্রয়োজনীয় ফিচার ইনপুট নেওয়ার চমৎকার ইন্টেলিজেন্ট মাল্টিপল চয়েস ফর্ম।"
                   : "Replace simple contact lines with smart multi-tiered surveys extracting project details before booking the kick-off call."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              02 // INBOUND STRATEGY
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
                <Percent size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "মডুলার ভ্যালু ও প্রাইস চার্ট" : "Multi-tier Value Matrix"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "এজেন্সির বিভিন্ন সার্ভিস ডিস্ট্রিবিউশন প্ল্যান (বেসিক, রেটেইনার, এন্টারপ্রাইজ) মডিউল যা ক্লায়েন্টকে দ্রুত সিদ্ধান্ত নিতে সাহায্য করবে।"
                  : "Structure variable retainer details with explicit bullet guides, transparent delivery speeds, and clear support packages."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              03 // VALUE PRICING
            </span>
          </motion.div>
        </div>

        {/* BOTTOM CALL TO ACTION */}
        <div className="bg-[#090a0f] border border-white/5 rounded-[32px] p-8 md:p-12 text-center max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute right-0 bottom-0 w-[300px] h-[300px] bg-indigo-500/[0.02] blur-[100px] rounded-full pointer-events-none" />
          
          <div className="relative z-10 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
              {isBN ? "আপনার এজেন্সির ক্লায়েন্ট ফ্লাড দ্বিগুণ করুন?" : "Command Higher Retainers Now"}
            </h3>

            <button 
              onClick={() => setShowInquiryForm(true)}
              className="py-4 px-8 rounded-xl bg-primary-orange text-black font-extrabold text-sm hover:bg-white hover:text-black transition-all duration-300 shadow-xl inline-flex items-center gap-2 cursor-pointer"
            >
              {isBN ? "এজেন্সি সমাধান নিয়ে আলোচনা ড্রাফট করুন" : "Schedule Agency Concept Call"}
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
                  {isBN ? "এজেন্সি ওয়েবসাইট আলোচনা" : "Agency Solution Application"}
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
                      <h4 className="font-bold text-lg text-white">{isBN ? "ধন্যবাদ! আমরা বুকিং সাকসেসড করেছি।" : "Submitted Successfully!"}</h4>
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
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500"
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
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "আপনার এজেন্সির প্রধান নিশ বা ক্যাটাগরি সংক্ষেপে:" : "Agency Category & Inbound Targets:"}</label>
                      <textarea 
                        name="message"
                        value={formData.message}
                        onChange={handleInquiryChange}
                        rows={3}
                        placeholder={isBN ? "যেমন: সফটওয়্যার এজেন্সির জন্য কেস স্টাডি ও কন্টাক্ট লিড ফর্ম..." : "e.g., Marketing agency wanting custom diagnostics value matrix..."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 resize-none"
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
                        className="flex-1 py-3 px-4 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-xs font-bold text-slate-900 hover:text-white"
                      >
                        {isBN ? "প্রস্তাব পাঠান" : "Submit Scope Definition"}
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
