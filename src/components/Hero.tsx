import { motion } from "framer-motion";
import { ArrowRight, Play, Cloud, ShoppingBag, Home, GraduationCap, Briefcase, Calendar, LayoutDashboard, Globe, Award, Newspaper, Utensils } from "lucide-react";
import { useRef } from "react";
import { useTranslation } from "../context/LanguageContext";
import { WaveBackground } from "./Background";
import { Link } from "react-router-dom";

const ConnectionPath = ({ d, delay = 0 }: { d: string; delay?: number }) => (
  <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" fill="none">
    <motion.path
      d={d}
      stroke="url(#pathGradient)"
      strokeWidth="1"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 0.3 }}
      transition={{ duration: 2, delay, ease: "easeInOut" }}
    />
    <motion.circle
      r="2"
      fill="#FF6231"
      initial={{ offsetDistance: "0%" }}
      animate={{ offsetDistance: "100%" }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "linear",
        delay
      }}
      style={{ offsetPath: `path('${d}')` }}
    >
      <animate
        attributeName="opacity"
        values="0;1;1;0"
        dur="3s"
        repeatCount="indefinite"
        begin={`${delay}s`}
      />
    </motion.circle>
    <defs>
      <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#444" />
        <stop offset="50%" stopColor="#FF6231" />
        <stop offset="100%" stopColor="#444" />
      </linearGradient>
    </defs>
  </svg>
);

const FloatingNode = ({ icon: Icon, label, x, y, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay, type: "spring", damping: 15 }}
    className="absolute z-20 flex flex-col items-center gap-2.5"
    style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
  >
    <div className="w-14 h-14 rounded-2xl glass flex items-center justify-center border-white/20 group transition-all duration-500 hover:border-primary-orange/60 hover:shadow-[0_0_25px_rgba(255,98,49,0.4)]">
      <Icon size={24} className="text-slate-200 group-hover:text-primary-orange transition-colors" />
    </div>
    <span className="text-[11px] sm:text-[12px] font-bold uppercase tracking-widest text-slate-100 select-none whitespace-nowrap bg-black/50 px-2 py-0.5 rounded-md backdrop-blur-md border border-white/5 shadow-lg">{label}</span>
  </motion.div>
);

export const Hero = () => {
  const { t, lang } = useTranslation();
  const containerRef = useRef(null);

  return (
    <section ref={containerRef} className="relative pt-24 sm:pt-28 md:pt-32 lg:pt-36 pb-16 md:pb-24 px-6 overflow-hidden min-h-[84vh] flex items-center">
      <WaveBackground />
      
      {/* Cinematic Grid */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto w-full z-40 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left column: High-fidelity typography and CTA */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-white/5 mb-6"
          >
            <div className="w-1.5 h-1.5 bg-primary-orange rounded-full animate-pulse" />
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#FF6231]/80">Scale your vision faster</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-display font-bold tracking-tight mb-6 leading-[1.1] text-white"
          >
            {lang === 'BN' ? (
              <>ভবিষ্যতের আধুনিক <br /> <span className="text-gradient-orange">ডিজিটাল ইকোসিস্টেম</span></>
            ) : (
              <>Architecting the Future of <br /> <span className="text-gradient-orange">Web Experiences</span></>
            )}
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-lg text-slate-400 mb-10 max-w-xl leading-relaxed"
          >
            {lang === 'BN' ? (
              "আমরা শুধু ওয়েবসাইট বানাই না, আমরা তৈরি করি ব্যবসার সম্পূর্ণ ডিজিটাল পরিচয়। Stack N-এর আধুনিক ডিজাইন এবং শক্তিশালী ইঞ্জিনিয়ারিং আপনার ব্যবসাকে নিয়ে যাবে গ্লোবাল স্ট্যান্ডার্ডে।"
            ) : (
              "We build high-performance digital ecosystems, sleek user interfaces, and custom web applications tailored for businesses that refuse to settle for ordinary."
            )}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-12 lg:mb-0"
          >
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-gradient-orange text-white font-bold px-8 py-4 rounded-2xl flex items-center gap-3 transition-all"
              >
                {t("hero.cta")}
                <ArrowRight size={18} />
              </motion.button>
            </Link>
            
            <Link to="/products">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 rounded-2xl glass border-white/10 font-bold text-white flex items-center gap-3 transition-all"
              >
                <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center">
                  <Play size={8} fill="white" className="ml-0.5" />
                </div>
                {t("hero.explore")}
              </motion.button>
            </Link>
          </motion.div>
        </div>

        {/* Right column: Beautiful node animation cleanly separated */}
        <div className="lg:col-span-5 relative w-full h-[480px] sm:h-[560px] md:h-[620px] lg:h-[680px] flex items-center justify-center overflow-visible">
          {/* Node Visualization scaling wrapper - absolute pixel dimensions scaled appropriately and shifted slightly left for optimal layout */}
          <div className="absolute left-[44%] sm:left-[46%] lg:left-[41%] xl:left-[43%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] scale-[0.48] sm:scale-[0.58] md:scale-[0.65] lg:scale-[0.75] xl:scale-[0.88] origin-center pointer-events-none opacity-90 select-none">
             <ConnectionPath d="M 230 144 L 360 204" delay={0.1} />
             <ConnectionPath d="M 360 204 L 500 300" delay={0.2} />
             <ConnectionPath d="M 200 300 L 500 300" delay={0.3} />
             <ConnectionPath d="M 250 456 L 340 396" delay={0.4} />
             <ConnectionPath d="M 340 396 L 500 300" delay={0.5} />
             <ConnectionPath d="M 500 108 L 500 300" delay={0.6} />
             <ConnectionPath d="M 520 492 L 500 300" delay={0.7} />
             <ConnectionPath d="M 640 204 L 500 300" delay={0.8} />
             <ConnectionPath d="M 660 396 L 500 300" delay={0.9} />
             <ConnectionPath d="M 750 144 L 640 204" delay={1.0} />
             <ConnectionPath d="M 780 300 L 500 300" delay={1.1} />

             <FloatingNode icon={Cloud} label="SaaS" x={23} y={24} delay={0.5} />
             <FloatingNode icon={ShoppingBag} label="E-Commerce" x={20} y={50} delay={0.6} />
             <FloatingNode icon={Home} label="Real Estate" x={25} y={76} delay={0.7} />
             <FloatingNode icon={GraduationCap} label="LMS" x={36} y={34} delay={0.8} />
             <FloatingNode icon={Briefcase} label="Portfolio" x={34} y={66} delay={0.9} />
             <FloatingNode icon={Calendar} label="Booking Website" x={50} y={18} delay={1.0} />
             <FloatingNode icon={LayoutDashboard} label="Dashboard/Admin" x={52} y={82} delay={1.1} />
             <FloatingNode icon={Globe} label="Company Website" x={64} y={34} delay={1.2} />
             <FloatingNode icon={Award} label="Personal Brand" x={66} y={66} delay={1.3} />
             <FloatingNode icon={Newspaper} label="News Portal" x={75} y={24} delay={1.4} />
             <FloatingNode icon={Utensils} label="Restaurant" x={78} y={50} delay={1.5} />

             {/* Central Processor - Stack N Que Logo Emblem */}
             <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute left-1/2 top-[300px] -translate-x-1/2 -translate-y-1/2 z-30"
             >
                <div className="w-32 h-32 relative animate-bounce-slow">
                   {/* Cool pulsing background glow behind the logo */}
                   <div className="absolute inset-0 bg-primary-orange/20 blur-2xl rounded-full" />
                   {/* Sleek branded glassmorphic container with thin border and generous image space */}
                   <div className="absolute inset-0 glass rounded-3xl border border-white/10 flex items-center justify-center p-2.5 shadow-[0_0_40px_rgba(255,98,49,0.15)] hover:border-primary-orange/30 transition-all duration-300">
                      <img 
                         src="/stacknque.png" 
                         alt="Stack N Que" 
                         className="w-full h-full object-contain filter drop-shadow-[0_4px_12px_rgba(255,98,49,0.3)] select-none"
                         referrerPolicy="no-referrer"
                      />
                   </div>
                </div>
             </motion.div>
          </div>
        </div>

      </div>

      {/* Trusted By Section - Placed cleanly at the bottom */}
      <div className="absolute bottom-6 left-0 right-0 w-full z-40 hidden md:block">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 0.6 }}
            className="w-full border-t border-white/5 pt-6"
          >
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-[9px] uppercase tracking-[0.35em] text-slate-600 font-bold">Trusted by modern engineering teams</span>
              <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-12 opacity-40">
                 {['Auto Sprint', 'Combined Fashions', 'Carlayy'].map((name) => (
                    <span key={name} className="text-sm font-bold text-slate-400 hover:text-white transition-all cursor-default">
                      {name}
                    </span>
                 ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
