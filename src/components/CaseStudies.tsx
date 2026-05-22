import { motion } from "framer-motion";
import { ArrowUpRight, Target } from "lucide-react";

const CASE_STUDIES = [
  {
    id: "auto-sprint",
    title: "Auto Sprint",
    subtitle: "Complete Digital Garage Ecosystem",
    category: "Full-Stack",
    image: "https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&q=80&w=800",
    span: "lg:col-span-2 lg:row-span-2"
  },
  {
    id: "e-com-premium",
    title: "Next-Gen Retail",
    subtitle: "Modern E-Commerce Experience",
    category: "E-Commerce",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    span: "lg:col-span-1 lg:row-span-1"
  },
  {
    id: "user-growth",
    title: "User Retention",
    subtitle: "Growth & Engagement Systems",
    category: "Growth",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800",
    span: "lg:col-span-1 lg:row-span-1"
  }
];

export const CaseStudies = () => {
  return (
    <section id="case-studies" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
         <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-xl glass border-white/5 mb-6">
                <Target size={16} className="text-[#7C5CFF]" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#7C5CFF]">Success Engineering</span>
              </div>
              <h3 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tight">
                 Results that define the <br /> <span className="text-gradient-orange">future of tech.</span>
              </h3>
            </div>
            <p className="text-slate-500 max-w-sm text-sm leading-relaxed mb-4">
              We help companies scale by building robust digital infrastructure that doesn't just work, but leads the market.
            </p>
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-[300px]">
            {CASE_STUDIES.map((study, i) => (
              <motion.div 
                key={study.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className={`group relative rounded-[40px] overflow-hidden glass border-white/5 ${study.span}`}
              >
                 <img 
                   src={study.image} 
                   alt={study.title} 
                   className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-all duration-1000" 
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />
                 
                 <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <div className="max-w-md">
                       <motion.h4 
                         initial={{ opacity: 0, y: 10 }}
                         whileInView={{ opacity: 1, y: 0 }}
                         transition={{ delay: 0.1 }}
                         className="text-2xl md:text-3xl font-display font-bold text-white mb-2"
                       >
                         {study.title}
                       </motion.h4>
                       <motion.p 
                         initial={{ opacity: 0, y: 10 }}
                         whileInView={{ opacity: 1, y: 0 }}
                         transition={{ delay: 0.15 }}
                         className="text-slate-200 text-sm leading-relaxed"
                       >
                         {study.subtitle || study.category}
                       </motion.p>
                    </div>
                    {/* Visual indicator of project link */}
                    <motion.div 
                      className="absolute top-8 right-8 w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                    >
                      <ArrowUpRight size={18} className="text-white" />
                    </motion.div>
                 </div>
              </motion.div>
            ))}
         </div>
      </div>
    </section>
  );
};
