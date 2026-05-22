/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LanguageProvider } from "./context/LanguageContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { Home } from "./pages/Home";
import { ServicesPage } from "./pages/ServicesPage";
import { ProductsPage } from "./pages/ProductsPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { QuotePage } from "./pages/QuotePage";
import { EcommerceDetail } from "./pages/EcommerceDetail";
import { CompanyWebsiteDetail } from "./pages/CompanyWebsiteDetail";
import { PortfolioDetail } from "./pages/PortfolioDetail";
import { RestaurantDetail } from "./pages/RestaurantDetail";
import { RealEstateDetail } from "./pages/RealEstateDetail";
import { SaasDetail } from "./pages/SaasDetail";
import { PersonalBrandDetail } from "./pages/PersonalBrandDetail";
import { NewsPortalDetail } from "./pages/NewsPortalDetail";
import { LMSDetail } from "./pages/LMSDetail";
import { BookingWebsiteDetail } from "./pages/BookingWebsiteDetail";
import { DashboardDetail } from "./pages/DashboardDetail";
import { FashionBrandDetail } from "./pages/FashionBrandDetail";
import { AgencyWebsiteDetail } from "./pages/AgencyWebsiteDetail";
import { LandingPageDetail } from "./pages/LandingPageDetail";
import { BlogDetail } from "./pages/BlogDetail";
import { CMSDetail } from "./pages/CMSDetail";
import { AutoSprintCaseStudy } from "./pages/AutoSprintCaseStudy";
import { AnimatePresence, motion } from "framer-motion";

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div 
        key={location.pathname}
        initial={{ opacity: 0, filter: "blur(10px)", scale: 0.98 }}
        animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
        exit={{ opacity: 0, filter: "blur(10px)", scale: 1.02 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1 flex flex-col"
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/ecommerce" element={<EcommerceDetail />} />
          <Route path="/services/company" element={<CompanyWebsiteDetail />} />
          <Route path="/services/portfolio" element={<PortfolioDetail />} />
          <Route path="/services/restaurant" element={<RestaurantDetail />} />
          <Route path="/services/real-estate" element={<RealEstateDetail />} />
          <Route path="/services/saas" element={<SaasDetail />} />
          <Route path="/services/personal-brand" element={<PersonalBrandDetail />} />
          <Route path="/services/news-portal" element={<NewsPortalDetail />} />
          <Route path="/services/lms" element={<LMSDetail />} />
          <Route path="/services/booking-website" element={<BookingWebsiteDetail />} />
          <Route path="/services/dashboard" element={<DashboardDetail />} />
          <Route path="/services/fashion-brand" element={<FashionBrandDetail />} />
          <Route path="/services/agency-website" element={<AgencyWebsiteDetail />} />
          <Route path="/services/landing-page" element={<LandingPageDetail />} />
          <Route path="/services/blog" element={<BlogDetail />} />
          <Route path="/services/cms" element={<CMSDetail />} />
          <Route path="/case-study/auto-sprint" element={<AutoSprintCaseStudy />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/quote" element={<QuotePage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="relative min-h-screen selection:bg-primary-orange/30 bg-[#050505] flex flex-col">
          <Navbar />
          <main className="flex-1">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
      </Router>
    </LanguageProvider>
  );
}
