import { Logo } from "./Logo";
import { Github, Twitter, Linkedin, Instagram } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="py-20 px-6 border-t border-white/5">
       <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
             <div className="space-y-8">
                <Logo />
                <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                   Designing and building systems that scale for the next generation of digital-first businesses.
                </p>
                <div className="flex items-center gap-4">
                   {[Twitter, Github, Linkedin, Instagram].map((Icon, i) => (
                     <a key={i} href="#" className="w-10 h-10 glass rounded-xl flex items-center justify-center text-slate-400 hover:text-white transition-colors">
                        <Icon size={18} />
                     </a>
                   ))}
                </div>
             </div>

             <div>
                <h5 className="text-white font-bold mb-8">Navigation</h5>
                <ul className="space-y-4 text-slate-500 text-sm">
                   <li><Link to="/services" className="hover:text-primary-orange transition-colors">Services</Link></li>
                   <li><Link to="/products" className="hover:text-primary-orange transition-colors">Products</Link></li>
                   <li><Link to="/about" className="hover:text-primary-orange transition-colors">About Us</Link></li>
                   <li><Link to="/contact" className="hover:text-primary-orange transition-colors">Contact</Link></li>
                </ul>
             </div>

             <div>
                <h5 className="text-white font-bold mb-8">Products</h5>
                <ul className="space-y-4 text-slate-500 text-sm">
                   <li><Link to="/products" className="hover:text-accent-blue transition-colors">Combined Fashions</Link></li>
                   <li><Link to="/case-study/auto-sprint" className="hover:text-accent-blue transition-colors">Auto Sprint Journey</Link></li>
                   <li><Link to="/products" className="hover:text-accent-blue transition-colors">Tong Ghor</Link></li>
                   <li><Link to="/products" className="hover:text-accent-blue transition-colors">Art In</Link></li>
                </ul>
             </div>

             <div>
                <h5 className="text-white font-bold mb-8">Company</h5>
                <ul className="space-y-4 text-slate-500 text-sm">
                   <li><Link to="/about" className="hover:text-white transition-colors">About Story</Link></li>
                   <li><Link to="/" className="hover:text-white transition-colors">Project Stories</Link></li>
                   <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                </ul>
             </div>
          </div>

          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
             <div className="text-[10px] text-slate-600 uppercase tracking-widest font-bold">
                © 2026 STACK N QUE. Engineered For Modern Businesses.
             </div>
             <div className="text-[10px] text-slate-600 uppercase tracking-widest font-bold">
                Built With Precision By Stack N Que.
             </div>
          </div>
       </div>
    </footer>
  );
};
