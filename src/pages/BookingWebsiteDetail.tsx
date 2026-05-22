import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowLeft, 
  Calendar, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Check, 
  User,
  Heart,
  CalendarCheck,
  CheckCircle,
  Bell,
  Globe
} from "lucide-react";
import { Link } from "react-router-dom";

export const BookingWebsiteDetail = () => {
  const [localLang, setLocalLang] = useState<string>("BN");
  const isBN = localLang === "BN";

  // Slot Scheduler states
  const [selectedDate, setSelectedDate] = useState<string>("2026-05-25");
  const [selectedSlot, setSelectedSlot] = useState<string>("");
  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);
  
  const [showInquiryForm, setShowInquiryForm] = useState<boolean>(false);
  const [submittedInquiry, setSubmittedInquiry] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const timeSlots = ["09:00 AM", "11:30 AM", "02:00 PM", "04:30 PM", "07:00 PM"];

  const handleBookSlot = (slot: string) => {
    setSelectedSlot(slot);
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
    }, 4000);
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
        <div className="absolute top-20 left-10 w-[450px] h-[450px] bg-yellow-500/[0.04] blur-[140px] rounded-full" />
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
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-xs font-bold text-yellow-500 uppercase tracking-wider">
                <Calendar size={14} className="animate-pulse" />
                {isBN ? "📅 স্বয়ংক্রিয় শিডিউলিং ও বুকিং মেশিন" : "📅 FRICTIONLESS RESERVATION SCHEDULER"}
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-black text-white leading-tight tracking-tight">
                {isBN ? "বুকিং ও শিডিউলিং" : "Smart Booking"} <br />
                <span className="text-gradient-orange">{isBN ? "ওয়েবসাইট প্ল্যাটফর্ম" : "Scheduler System"}</span>
              </h1>

              <p className="text-lg md:text-xl text-slate-300 font-sans leading-relaxed tracking-wide font-normal">
                {isBN 
                  ? "ম্যানুয়ালি সময় নষ্ট না করে আপনার বুকিং সিস্টেম করুন ১০০% অটোমেটেড। রিয়েল-টাইম স্লট খোঁজার সুবিধা, গুগল ক্যালেন্ডার সিঙ্ক এবং অটোমেটেড কাস্টমার এসএমএস রিমাইন্ডার সহ যেকোনো ডক্টর অ্যাপয়েন্টমেন্ট বা কনসাল্টিং বুকিং করুন সহজ।" 
                  : "Say goodbye to complex phone arrangements. We create automatic slots-assigning websites supporting Google Calendar Sync, immediate payments, and SMS alerts to guarantee zero-no-show visits."}
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-primary-orange">Live</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "রিয়েল-টাইম স্লটস" : "Instant Slots"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-yellow-500">Auto</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "নিউজ রিমাইন্ডার্স" : "SMS/Email Alerts"}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black font-display text-blue-400">Sync</span>
                  <span className="text-xs text-slate-400 mt-1">{isBN ? "গুগল ক্যালেন্ডার" : "GCal Sync"}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Interactive booking slot simulator */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative w-full max-w-[420px] rounded-[36px] bg-[#0c0d12]/75 border border-white/5 p-6 flex flex-col justify-between overflow-hidden shadow-[20px_20px_60px_rgba(0,0,0,0.6)] group hover:border-yellow-500/20 transition-all duration-500"
            >
              <div className="absolute -right-20 -top-20 w-60 h-60 bg-yellow-500/10 blur-[60px] rounded-full group-hover:bg-yellow-500/15 transition-all duration-500" />
              
              <div className="relative z-10 flex flex-col space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <span className="text-[10px] font-mono tracking-widest text-yellow-400 font-extrabold uppercase">{isBN ? "লাইভ অ্যাপয়েন্টমেন্ট সিঞ্চ" : "REAL-TIME SLOT SCHEDULER"}</span>
                  <CalendarCheck size={16} className="text-yellow-400 animate-pulse" />
                </div>

                {/* Calendar simulation */}
                <div className="bg-[#121318]/90 border border-white/5 rounded-2xl p-4 space-y-3">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">{isBN ? "তারিখ বেছে নিন:" : "Target Date:"}</span>
                    <span className="font-mono text-white font-bold">{selectedDate}</span>
                  </div>

                  {bookingSuccess ? (
                    <motion.div 
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="py-6 flex flex-col items-center justify-center text-center space-y-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl"
                    >
                      <CheckCircle className="text-emerald-400" size={28} />
                      <div className="text-xs font-bold text-white">{isBN ? "বুকিং সাকসেসফুল!" : "Slot Reserved!"}</div>
                      <div className="text-[9px] text-slate-400 font-mono">{selectedSlot} on May 25</div>
                    </motion.div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          onClick={() => handleBookSlot(slot)}
                          className="py-2.5 px-3 rounded-lg bg-white/5 hover:bg-yellow-500/10 border border-white/5 hover:border-yellow-500/30 text-[11px] font-bold text-slate-300 hover:text-white transition-all cursor-pointer text-center"
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="text-[10px] text-slate-500 border-t border-white/5 pt-4 mt-4 flex items-center justify-between">
                <span>Direct CRM integration Slot</span>
                <span>Optimized Scheduling Vibe</span>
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
              <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-500 mb-6">
                <Clock size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "রিয়েল-টাইম স্লট প্যানেল" : "Live Slot Customizer"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "গ্রাহকদের রিমোটলি ফাঁকা সময় ও স্লট দেখার ঝঞ্ঝাটহীন ব্যবস্থা, যা ডাবল বুকিংয়ের ঝুঁকি সম্পূর্ণ দূর করবে।"
                  : "Interactive interface dynamically rendering available hours on custom service grids, avoiding double booking blocks."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              01 // APPOINTMENT LOGIC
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
                <Bell size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "অটোমেটেড রিমাইন্ডার এলার্ট" : "Auto WhatsApp/SMS Alerts"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "অ্যাপয়েন্টমেন্টের ৩ ঘন্টা বা ১ দিন আগে কাস্টমারকে স্বয়ংক্রিয় শুভেচ্ছা ও কনফার্মেশন রিমাইন্ডার এলার্ট পাঠানোর সুবিধা।"
                  : "Reduce customer no-shows with integrated automated alert setups via Twilio SMS or reliable WhatsApp triggers."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              02 // NOTIFICATION ENGINE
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
              <div className="w-10 h-10 rounded-xl bg-orange-600/10 flex items-center justify-center text-orange-400 mb-6">
                <Globe size={20} />
              </div>
              <h3 className="text-xl font-bold font-display text-white mb-3">
                {isBN ? "৩য় পক্ষীয় ক্যালেন্ডার সিঙ্ক" : "Google / Outlook Sync"}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed font-normal">
                {isBN 
                  ? "ব্যক্তিগত গুগল বা আউটলুক ক্যালেন্ডারের সাথে ডেটা ও কন্টাক্ট ইনফো রিয়েল টাইমে সিঙ্ক, যাতে শিডিউল এড়ানোর ভয় না থাকে।"
                  : "Instantly feed reservations down to personal Google accounts using smart custom calendar integrations."}
              </p>
            </div>
            <span className="text-[10px] font-mono tracking-widest text-[#444] mt-8 uppercase block">
              03 // VALUED PRODUCTIVITY
            </span>
          </motion.div>
        </div>

        {/* BOTTOM CALL TO ACTION */}
        <div className="bg-[#090a0f] border border-white/5 rounded-[32px] p-8 md:p-12 text-center max-w-4xl mx-auto relative overflow-hidden">
          <div className="absolute right-0 bottom-0 w-[300px] h-[300px] bg-yellow-500/[0.02] blur-[100px] rounded-full pointer-events-none" />
          
          <div className="relative z-10 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
              {isBN ? "আপনার বুকিং প্রসেস অটোমেট করতে প্রস্তুত?" : "Ready to Automate your Bookings?"}
            </h3>

            <button 
              onClick={() => setShowInquiryForm(true)}
              className="py-4 px-8 rounded-xl bg-primary-orange text-black font-extrabold text-sm hover:bg-white hover:text-black transition-all duration-300 shadow-xl inline-flex items-center gap-2 cursor-pointer"
            >
              {isBN ? "বুকিং পোর্টাল কনসালটেশন কিকস্টার্ট করুন" : "Schedule Booking Project Call"}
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
                  {isBN ? "বুকিং ওয়েবসাইট কনসালটেশন" : "Reservation Website Proposal"}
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
                      <h4 className="font-bold text-lg text-white">{isBN ? "সাকসেসফুল অনুরোধ!" : "Completed!"}</h4>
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
                        placeholder={isBN ? "হাসান" : "Hasan Sifat"}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-yellow-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "ফোন নাম্বার:" : "Mobile / WhatsApp Number:"}</label>
                      <input 
                        type="tel" 
                        required
                        name="phone"
                        value={formData.phone}
                        onChange={handleInquiryChange}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-yellow-500"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">{isBN ? "আপনার বুকিং বিজনেস ধারণা:" : "Inquiry / Niche Scope:"}</label>
                      <textarea 
                        name="message"
                        value={formData.message}
                        onChange={handleInquiryChange}
                        rows={3}
                        placeholder={isBN ? "যেমন: ডক্টর চেম্বার বুকিং মোবাইল অ্যাপ্লিকেশন..." : "e.g., Dental clinic appointment scheduler with online slot updates..."}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-yellow-500 resize-none"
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
                        className="flex-1 py-3 px-4 rounded-xl bg-yellow-500 hover:bg-yellow-600 text-xs font-bold text-black"
                      >
                        {isBN ? "প্রস্তাব পাঠান" : "Submit Request"}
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
