import { motion } from "framer-motion";
import { Send, Sparkles } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "../context/LanguageContext";

export const Contact = () => {
  const { t } = useTranslation();
  const [budget, setBudget] = useState(5000);
  const [projectType, setProjectType] = useState('CMS');
  
  return (
    <section id="contact" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
         <div className="glass rounded-[48px] p-8 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary-orange/5 blur-[120px] rounded-full" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-blue/5 blur-[120px] rounded-full" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 relative z-10">
               <div>
                  <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8">
                     {t("contact.title")}
                  </h2>
                  <p className="text-lg text-slate-400 mb-12 max-w-md leading-relaxed">
                     {t("contact.sub")}
                  </p>

                  <div className="space-y-8">
                     <div className="flex items-center gap-6">
                        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
                           <Sparkles size={20} className="text-primary-orange" />
                        </div>
                        <div>
                           <div className="text-sm font-bold text-white">Full Product Cycle</div>
                           <div className="text-xs text-slate-500">From concept to global scaling.</div>
                        </div>
                     </div>
                     <div className="flex items-center gap-6">
                        <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">
                           <Send size={20} className="text-accent-blue" />
                        </div>
                        <div>
                           <div className="text-sm font-bold text-white">Rapid Communication</div>
                           <div className="text-xs text-slate-500">Zero friction, async-first workflow.</div>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="space-y-8">
                  {/* Estimator */}
                  <div className="glass p-6 rounded-3xl border-primary-orange/20 bg-primary-orange/5">
                     <div className="text-[10px] uppercase tracking-widest text-primary-orange font-bold mb-4">Interactive Estimator</div>
                     <div className="grid grid-cols-3 gap-3 mb-6">
                        {['CMS', 'Product', 'System'].map(type => (
                           <button 
                             key={type}
                             onClick={() => setProjectType(type)}
                             className={`text-[10px] font-bold py-2 rounded-xl border transition-all ${
                               projectType === type 
                               ? 'bg-primary-orange text-bg-deep border-primary-orange' 
                               : 'bg-white/5 text-slate-400 border-white/10 hover:border-white/30'
                             }`}
                           >
                              {type}
                           </button>
                        ))}
                     </div>
                     <div className="flex justify-between items-center">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Est. Timeline</span>
                        <span className="text-sm font-bold text-white">
                           {projectType === 'CMS' ? '2-4 Weeks' : projectType === 'Product' ? '6-8 Weeks' : '12+ Weeks'}
                        </span>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold ml-2">Name</label>
                        <input className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-primary-orange/50 transition-colors" placeholder="Foisal Hasan" />
                     </div>
                     <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold ml-2">Email</label>
                        <input className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-primary-orange/50 transition-colors" placeholder="hello@stacknque.com" />
                     </div>
                  </div>

                  <div className="space-y-4">
                     <div className="flex justify-between items-center text-[10px] uppercase tracking-widest text-slate-500 font-bold ml-2">
                        <span>Project Budget</span>
                        <span className="text-primary-orange">${budget}+</span>
                     </div>
                     <input 
                       type="range" 
                       min="1000" 
                       max="50000" 
                       step="1000"
                       value={budget}
                       onChange={(e) => setBudget(parseInt(e.target.value))}
                       className="w-full h-2 bg-white/10 rounded-full appearance-none cursor-pointer accent-primary-orange" 
                     />
                  </div>

                  <div className="space-y-2">
                     <label className="text-[10px] uppercase tracking-widest text-slate-500 font-bold ml-2">Message</label>
                     <textarea className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-primary-orange/50 transition-colors h-32 resize-none" placeholder="Tell us about your project..." />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full bg-gradient-orange text-bg-deep font-bold py-5 rounded-2xl shadow-[0_0_30px_rgba(255,140,90,0.2)]"
                  >
                     Send Proposal
                  </motion.button>
               </div>
            </div>
         </div>
      </div>
    </section>
  );
};
