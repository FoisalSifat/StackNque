import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Logo } from "./Logo";
import { Menu, X, ChevronDown } from "lucide-react";
import { useTranslation } from "../context/LanguageContext";

const NAV_LINKS = [
  { key: "nav.home", href: "/" },
  { key: "nav.services", href: "/services" },
  { key: "nav.products", href: "/products" },
  { key: "nav.about", href: "/about" },
  { key: "nav.contact", href: "/contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang, toggleLang, t } = useTranslation();
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "bg-black/60 backdrop-blur-xl border-b border-white/5 py-4" : "bg-transparent py-8"}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Logo className="h-8" />

        {/* Centered Desktop Nav */}
        <div className="hidden md:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">
          {NAV_LINKS.map((link) => (
            <div key={link.key} className="flex items-center gap-1 group cursor-pointer">
              <Link
                to={link.href}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === link.href ? "text-primary-orange" : "text-slate-300 hover:text-white"
                }`}
              >
                {t(link.key)}
              </Link>
              {link.key.includes('services') || link.key.includes('products') ? (
                <ChevronDown size={12} className={`text-slate-500 group-hover:text-white transition-all group-hover:rotate-180 ${location.pathname === link.href ? "text-primary-orange" : ""}`} />
              ) : null}
            </div>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-6">
           <button 
             onClick={toggleLang}
             className="text-xs font-bold text-slate-500 hover:text-white transition-colors"
           >
              {lang}
           </button>
          <Link to="/quote">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#FF6231] text-white font-bold px-6 py-2.5 rounded-full text-xs shadow-[0_0_20px_rgba(255,98,49,0.2)] hover:shadow-[0_0_30px_rgba(255,98,49,0.4)] transition-all cursor-pointer"
            >
              {t("nav.start")}
            </motion.button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white p-2 glass rounded-lg"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Premium Animated Line */}
      {isScrolled && (
        <motion.div 
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          className="absolute bottom-0 left-0 right-0 h-[1px] bg-linear-to-r from-transparent via-primary-orange/50 to-transparent origin-center"
        />
      )}

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 p-6 md:hidden"
          >
            <div className="glass rounded-3xl p-6 flex flex-col gap-6">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.key}
                  to={link.href}
                  className={`text-lg font-medium ${
                    location.pathname === link.href ? "text-primary-orange" : "text-slate-300"
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t(link.key)}
                </Link>
              ))}
              <Link 
                to="/quote"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-gradient-orange text-bg-deep text-center font-bold px-6 py-3 rounded-2xl w-full block text-sm"
              >
                {t("nav.start")}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  );
};
