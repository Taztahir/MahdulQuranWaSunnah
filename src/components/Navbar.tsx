import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import logo from '../assets/MahdulQuranWaSunnah.jpeg';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Programs', href: '#features' },
    { name: 'About Us', href: '#about' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed w-full z-50 flex justify-between items-center px-6 md:px-12 py-4 bg-transparent hover:bg-surface/90 backdrop-blur-sm transition-colors duration-300 group shadow-sm hover:shadow-xl"
      >
        <div className="flex items-center gap-4 relative z-[60]">
          <div className="w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden border-2 border-primary/20 shadow-md transform group-hover:scale-110 transition-transform duration-500">
            <img src={logo} alt="Mahdul Quran Logo" className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-[15px] md:text-2xl font-playfair tracking-wider text-primary m-0 leading-tight">
              معهد القرآن والسنة
            </h1>
            <span className="text-[7px] md:text-xs font-montserrat tracking-[0.2em] text-accent uppercase font-bold">
              Institute of the Qur'an & The Sunnah
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex gap-8 items-center font-montserrat text-sm font-bold text-primary/80">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="hover:text-primary hover:scale-110 transition-all duration-300">
              {link.name}
            </a>
          ))}
          <a href="https://wa.me/2348050908708?text=Assalamu%20Alaikum%2C%20I%20would%20like%20to%20inquire%20about%20the%20classes%20at%20Mahdul%20Quran%20Wa%20Sunnah." target="_blank" rel="noopener noreferrer" className="btn-primary py-3 px-8 text-xs shadow-lg shadow-primary/20">
            Join Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden relative z-[60] p-2 text-primary hover:bg-primary/5 rounded-xl transition-colors"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </motion.nav>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-primary flex flex-col items-center justify-center lg:hidden"
          >
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 p-2 text-white/70 hover:text-white transition-colors"
              aria-label="Close menu"
            >
              <X size={32} />
            </button>

            <div className="flex flex-col items-center gap-12 font-playfair w-full px-6">
              <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/20 shadow-2xl mb-4">
                <img src={logo} alt="Mahdul Quran Logo" className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col items-center gap-8">
                {navLinks.map((link, i) => (
                  <motion.a
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-3xl font-bold text-white hover:text-secondary transition-colors"
                  >
                    {link.name}
                  </motion.a>
                ))}
                <motion.a
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: navLinks.length * 0.1 }}
                  href="https://wa.me/2348050908708?text=Assalamu%20Alaikum%2C%20I%20would%20like%20to%20inquire%20about%20the%20classes%20at%20Mahdul%20Quran%20Wa%20Sunnah."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary mt-8 text-xl px-12 py-5"
                >
                  Join Now
                </motion.a>
              </div>
            </div>

            {/* Decorative Arabic Text Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] opacity-5 pointer-events-none text-white font-amiri whitespace-nowrap">
              القرآن الكريم
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
