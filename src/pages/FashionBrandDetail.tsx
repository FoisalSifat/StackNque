import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  Shirt, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Check, 
  ShoppingBag,
  Sparkle,
  Image,
  Instagram,
  Heart
} from "lucide-react";
import { Link } from "react-router-dom";

export const FashionBrandDetail = () => {
  const [localLang, setLocalLang] = useState<string>("BN");
  const isBN = localLang === "BN";

  // Swatch customizer states
  const [selectedColor, setSelectedColor] = useState<"charcoal" | "crimson" | "cyan">("charcoal");
  const [showInquiryForm, setShowInquiryForm] = useState<boolean>(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const swatches = {
    charcoal: {
      colorName: isBN ? "ম্যাট চারকোল" : "Matte Charcoal",
      bgClass: "bg-[#18181b]",
      textClassName: "text-zinc-400",
      description: isBN ? "প্রিমিয়াম ফিট, ম্যাট ব্ল্যাক প্রফেশনাল ভাইব।" : "Super-soft combed cotton with double-stitch matte perfection."
    },
    crimson: {
      colorName: isBN ? "রেসিং রেড" : "Racing Crimson",
      bgClass: "bg-[#ef4444]",
      textClassName: "text-red-400",
      description: isBN ? "বোল্ড আউটলুক, গর্জিয়াস লুক।" : "Vibrant lightweight textile perfect for premium track lookbooks."
    },
    cyan: {
      colorName: isBN ? "ইলেকট্রিক সায়ান" : "Electric Cyan",
      bgClass: "bg-[#06b6d4]",
      textClassName: "text-cyan-400",
      description: isBN ? "মডার্ন ভাইব, টেক-ফরোয়ার্ড ডিজাইন।" : "High-durability tech fabric designed with active cooling mesh."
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
        <div className="absolute top-20 left-10 w-[450px] h-[450px] bg-fuchsia-500/[0.04] blur-[140px] rounded-full" />
        <div className="absolute top-1/4 right-10 w-[550px] h-[550px] bg-pink-500/[0.03] blur-[160px] rounded-full" />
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
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-xs font-bold text-fuchsia-400 uppercase tracking-wider">
                <Shirt size={14} className="animate-pulse" />
                {isBN ? "✨ প্রিমিয়াম ফ্যাশন ও লাক্সারি ব্র্যান্ডিং" : "✨ PREMIUM FASHION RETAIL EXPERIENCE"}
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-white leading-tight tracking-tight">
                {isBN ? "ফ্যাশন ব্র্যান্ড ও" : "Fashion Brand"} <br />
                <span className="text-gradient-orange">{isBN ? "ইনস্ট্যান্ট শপিং রিটেইল" : "Dynamic Lookbook"}</span>
              </h1>

              <p className="text-lg md:text-xl text-slate-300 font-sans leading-relaxed tracking-wide font-normal">
                {isBN 
                  ? "ডিজিটাল ফ্যাশনে মূল চাবিকাঠি হলো চমৎকার ভিজ্যুয়াল উপস্থাপন। আমরা হাই-রেজুলিউশন মডুলার লুকবুক, থ্রিডি ইন্টারেক্টিভ কালার সোয়াচ, এবং কার্ট ও চেকআউট এক্সপেরিয়েন্স সহ ফ্যাশন ব্র্যান্ড ওয়েবসাইট তৈরি করি।" 
                  : "Elevate your apparel identity. We create immersive streetwear and lifestyle websites with high-fidelity lookbooks, click-to-cart checkout funnels, and integrated social feeds to capitalize on digital trends."}
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-primary-orange">3D Vibe</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "কালার সোয়াচেস" : "Color Swatches"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-fuchsia-400">HQ Feed</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "লুকবুক গ্যালারিস" : "Lookbooks Grid"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-blue-400">Insta</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "সোশ্যাল সাইট ইন্টিগ্রেশন" : "Social Feeds"}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Interactive swatch customizer mockup */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative w-full max-w-[420px] rounded-[36px] bg-[#0c0d12]/75 border border-white/5 p-6 flex flex-col justify-between overflow-hidden shadow-[20px_20px_60px_rgba(0,0,0,0.6)] group hover:border-fuchsia-500/20 transition-all duration-500"
            >
              <div className="absolute -right-20 -top-20 w-60 h-60 bg-fuchsia-500/10 blur-[60px] rounded-full group-hover:bg-fuchsia-500/15 transition-all duration-500" />
              
              <div className="relative z-10 flex flex-col space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <span className="text-[10px] font-mono tracking-widest text-fuchsia-400 font-extrabold uppercase">{isBN ? "ইন্টারেক্টিভ সোয়াচ মডিউল" : "REAL-TIME SWATCH PICKER"}</span>
                  <Sparkle size={16} className="text-fuchsia-400 animate-spin-slow" />
                </div>

                {/* Luxury item render container */}
                <div className="bg-[#121318]/90 border border-white/5 rounded-2xl p-5 space-y-4 text-center">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-slate-500">Carlayy Premium Fitted Tee</span>
                    <Heart size={14} className="text-fuchsia-400 fill-fuchsia-400/30" />
                  </div>

                  {/* Swatch-reactive card visual box */}
                  <div className="py-6 flex justify-center">
                    <div className="relative">
                      <motion.div 
                        className={`w-28 h-28 rounded-3xl ${swatches[selectedColor].bgClass} border border-white/10 shadow-lg flex items-center justify-center`}
                        layoutId="activeSwat"
                      >
                        <Shirt className="text-white/80" size={48} />
                      </motion.div>
                      <span className="absolute -bottom-2 -right-2 bg-black border border-white/10 rounded-full px-2 py-0.5 text-[8px] font-mono font-bold text-white uppercase select-none">AS // CR7</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-slate-300 font-mono">
                      {swatches[selectedColor].colorName}
                    </h4>
                    <p className="text-[9.5px] text-slate-500 mt-1 max-w-[220px] mx-auto font-sans leading-normal">
                      {swatches[selectedColor].description}
                    </p>
                  </div>

                  {/* Interactive Swatches Buttons */}
                  <div className="flex justify-center gap-3 pt-2">
                    {(["charcoal", "crimson", "cyan"] as const).map((clr) => (
                      <button
                        key={clr}
                        onClick={() => setSelectedColor(clr)}
                        className={`w-6 h-6 rounded-full border cursor-pointer transition-transform duration-300 ${
                          clr === "charcoal" ? "bg-zinc-800" : clr === "crimson" ? "bg-red-500" : "bg-cyan-400"
                        } ${selectedColor === clr ? "scale-125 border-white" : "border-white/10 hover:border-white/50"}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="text-[10px] text-slate-500 border-t border-white/5 pt-4 mt-4 flex items-center justify-between">
                <span>Tailored Brand Experience</span>
                <span>Responsive Swipe System</span>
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
              <div className="w-10 h-10 rounded-xl bg-fuchsia-500/10 flex items-center justify-center text-fuchsia-400 mb-6">
                <Image size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "প্রিমিয়াম হাই-রেজ লুকবুক" : "Responsive Dynamic Lookbooks"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "চমৎকার থিমে সাজানো ক্যাটালগ ও জুম-অন-হোভার ফটো গ্যালারি, যা আপনার পোশাকের আসল তন্তু ও কোয়ালিটি ফুটিয়ে তুলবে।"
                  : "Staggered mosaic gallery layouts optimized for ultra HD visual presentation and smooth parallax slide scrolling."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              01 // VISUAL FOCUS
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
                <ShoppingBag size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "ঝামেলাহীন শপিং কার্ট ও চেকআউট" : "Conversion-focused Cart Checkout"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "খুবই গতিশীল স্লাইড-কার্ট ও লোকাল মেথডে পেমেন্ট বা ক্যাশ অন ডেলিভারি (COD) সহ কুইক ওয়ান-পেজ চেকআউট মডিউল।"
                  : "Slide-out shopping drawers tracking orders flawlessly. Streamlined input checkout securing faster sales volumes."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              02 // REVENUE CONVERSION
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
                <Instagram size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "সোশ্যাল মিডিয়া ট্রাফিক কুয়েরি" : "Integrated Social Feeds"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                   ? "ইউজারদের সরাসরি ইনস্টাগ্রাম বা ফেসবুকের লেটেস্ট ফটো শুট ডাটাবেজ ডাইনামিকালি সাইটের গ্যালারিতে দেখানোর মডিউল।"
                   : "Auto-synced feeds connecting social communities to generate fresh organic branding and consumer retention loops."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              03 // SOCIAL TRAFFIC
            </span>
          </motion.div>
        </div>

        {/* BOTTOM CALL TO ACTION */}
        <div className="bg-[#090a0f] border border-white/5 rounded-[32px] p-8 md:p-12 text-center max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute right-0 bottom-0 w-[300px] h-[300px] bg-fuchsia-500/[0.02] blur-[100px] rounded-full pointer-events-none" />
          
          <div className="relative z-10 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
              {isBN ? "আপনার ক্লোথিং ব্র্যান্ড অনলাইন করতে প্রস্তুত?" : "Unchain Your Apparel Vision"}
            </h3>

            <button 
              onClick={() => setShowInquiryForm(true)}
              className="py-4 px-8 rounded-xl bg-primary-orange text-black font-extrabold text-sm hover:bg-white hover:text-black transition-all duration-300 shadow-xl inline-flex items-center gap-2 cursor-pointer"
            >
              {isBN ? "ফ্যাশন ব্র্যান্ড কনসালটেশন কিকস্টার্ট করুন" : "Schedule Luxury Retail Call"}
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
                  {isBN ? "ফ্যাশন ব্র্যান্ড সেশন আলোচনা" : "Fashion Brand Solution"}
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
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-fuchsia-400"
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
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-fuchsia-400"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "আপনার ক্লোথিং ব্র্যান্ড বা ফ্যাশন ভিশন সংক্ষেপে:" : "Brand Aesthetic Goals & Catalogues:"}</label>
                      <textarea 
                        name="message"
                        value={formData.message}
                        onChange={handleInquiryChange}
                        rows={3}
                        placeholder={isBN ? "যেমন: আমাদের জুয়েলারি বা আধুনিক পোশাকের জন্য কাস্টম লাক্সারি ওয়েবসাইট..." : "e.g., Luxury streetwear brand with animated color swatch drawers..."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-fuchsia-400 resize-none"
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
                        className="flex-1 py-3 px-4 rounded-xl bg-fuchsia-500 hover:bg-fuchsia-600 text-xs font-bold text-black hover:text-white"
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
