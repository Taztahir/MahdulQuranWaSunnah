import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import About from './components/About';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import LegalModal from './components/LegalModal';
import { motion, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';

function App() {
  const [legalView, setLegalView] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <AnimatePresence>
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen bg-background"
      >
        <Navbar />
        <Hero />
        <Features />
        <About />
        <Testimonials />
        <FAQ />
        <Contact />
        <Footer onLegalClick={setLegalView} />
        <ScrollToTop />
        <LegalModal type={legalView} onClose={() => setLegalView(null)} />

        {/* WhatsApp Floating Action Button */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 2.5 }}
          className="fixed bottom-10 right-10 z-50"
        >
          <a
            href="https://wa.me/2348050908708?text=Assalamu%20Alaikum%2C%20I%20would%20like%20to%20inquire%20about%20the%20classes%20at%20Mahdul%20Quran%20Wa%20Sunnah."
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#25D366] text-white px-6 py-4 rounded-full shadow-2xl shadow-[#25D366]/50 hover:scale-110 active:scale-95 transition-transform border-2 border-white/20"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /><path d="M8 12h.01" /><path d="M12 12h.01" /><path d="M16 12h.01" /></svg>
            <span className="font-bold hidden md:inline">Chat on WhatsApp</span>
          </a>
        </motion.div>
      </motion.main>
    </AnimatePresence>
  );
}

export default App;
