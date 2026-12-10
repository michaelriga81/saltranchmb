import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { ProcedurePage } from "./pages/ProcedurePage";
import { PracticePage } from "./pages/PracticePage";
import { PrivacyPolicyPage } from "./pages/PrivacyPolicyPage";
import { TermsOfServicePage } from "./pages/TermsOfServicePage";
import { GiftCardsPage } from "./pages/GiftCardsPage";
import { ContactPage } from "./pages/ContactPage";
import { SpecialsPage } from "./pages/SpecialsPage";
import { GalleryPage } from "./pages/GalleryPage";
import { FAQPage } from "./pages/FAQPage";
import { MembershipPage } from "./pages/MembershipPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { SEO } from "./components/SEO";

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // e.g. /terms-of-service#mobile-terms: scroll to that section
      setTimeout(() => {
        const el = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else if (pathname === '/about') {
      setTimeout(() => {
        const el = document.getElementById('about');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else if (pathname === '/services') {
      setTimeout(() => {
        const el = document.getElementById('services');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

// Shared by the browser (App) and the build-time prerender (entry-server.tsx).
export function AppShell() {
  return (
    <>
      <ScrollManager />
      <SEO />
      <div className="min-h-screen w-full flex flex-col bg-base text-ink">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<HomePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/monthly-promotions" element={<SpecialsPage />} />
          <Route path="/specials" element={<SpecialsPage />} />
          <Route path="/membership" element={<MembershipPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/about/galleries" element={<GalleryPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/about/faq" element={<FAQPage />} />
          <Route path="/services" element={<HomePage />} />
          <Route path="/practice" element={<PracticePage />} />
          <Route path="/services/:id" element={<ProcedurePage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-of-service" element={<TermsOfServicePage />} />
          <Route path="/shop/gift-cards" element={<GiftCardsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Footer />
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

