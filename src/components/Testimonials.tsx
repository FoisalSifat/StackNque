import { motion } from "framer-motion";
import { Play } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Alex Rivera",
    company: "Nexus Labs",
    text: "Stack N Que transformed our legacy infrastructure into a high-performance engine. Their vision for digital products is unmatched.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  },
  {
    name: "Sarah Chen",
    company: "Aether AI",
    text: "The precision in their engineering and the elegance in their design made them the perfect partners for our global launch.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
  },
  {
    name: "James Wilson",
    company: "Swift Auto",
    text: "They didn't just build an app; they built an ecosystem that redefined how we operate our workshops.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"
  }
];

export const Testimonials = () => {
  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
           <h2 className="text-sm font-bold uppercase tracking-[0.4em] text-accent-blue mb-4">Client Feedback</h2>
           <h3 className="text-4xl md:text-5xl font-display font-bold text-white">Trust In Precision.</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {TESTIMONIALS.map((t, i) => (
             <motion.div
               key={t.name}
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ delay: i * 0.1 }}
               className="glass rounded-[40px] p-8 space-y-8 group relative overflow-hidden"
             >
                <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity">
                   <Play size={40} className="text-white" />
                </div>
                
                <div className="flex items-center gap-4">
                   <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full border-2 border-white/10 group-hover:border-primary-orange/50 transition-colors" />
                   <div>
                      <h4 className="text-white font-bold">{t.name}</h4>
                      <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{t.company}</p>
                   </div>
                </div>

                <p className="text-slate-400 leading-relaxed italic">
                   "{t.text}"
                </p>
             </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
};
