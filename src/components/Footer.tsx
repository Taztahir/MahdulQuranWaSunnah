import { Send } from 'lucide-react';
import { Facebook, Instagram, TikTok } from './SocialIcons';
import logo from '../assets/MahdulQuranWaSunnah.jpeg';

interface FooterProps {
  onLegalClick: (type: 'privacy' | 'terms') => void;
}

const Footer = ({ onLegalClick }: FooterProps) => {
  return (
    <footer className="bg-primary text-white pt-24 pb-12 overflow-hidden relative">
      {/* Subtle Islamic pattern overlay */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/islamic-art.png')] opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/20 shadow-lg">
                <img src={logo} alt="Mahdul Quran Logo" className="w-full h-full object-cover" />
              </div>
              <h1 className="text-2xl font-playfair tracking-wider m-0 leading-tight">
                معهد القرآن والسنة
              </h1>
            </div>
            <p className="text-white/60 font-montserrat text-sm leading-relaxed">
              Empowering Muslim families with authentic Islamic education through modern, accessible, and high-quality learning programs.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.facebook.com/share/18gTNgm7Eu/" className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-secondary/40 transition-colors" target="_blank" rel="noopener noreferrer">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/iotqats?igsh=MWtmOXlmOWsybGQyMQ==" className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-secondary/40 transition-colors" target="_blank" rel="noopener noreferrer">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.tiktok.com/@iotqats" className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-secondary/40 transition-colors" target="_blank" rel="noopener noreferrer">
                <TikTok className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-8">Navigation</h3>
            <ul className="flex flex-col gap-4 text-white/70 font-montserrat text-sm">
              <li><a href="#" className="hover:text-secondary transition-colors">Home</a></li>
              <li><a href="#features" className="hover:text-secondary transition-colors">Programs</a></li>
              <li><a href="#about" className="hover:text-secondary transition-colors">About Us</a></li>
              <li><a href="https://wa.me/2348050908708?text=Assalamu%20Alaikum%2C%20I%20would%20like%20to%20inquire%20about%20the%20classes%20at%20Mahdul%20Quran%20Wa%20Sunnah." target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors">Enroll Today</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-8">Quick Links</h3>
            <ul className="flex flex-col gap-4 text-white/70 font-montserrat text-sm">
              <li><a href="#" className="hover:text-secondary transition-colors">Support Center</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Our Tutors</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Curriculum</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">FAQs</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-8">Newsletter</h3>
            <p className="text-white/60 text-sm mb-6">Stay updated with our latest programs and spiritual insights.</p>
            <div className="flex items-center gap-2 bg-white/10 p-2 rounded-2xl border border-white/10 ring-1 ring-white/5">
              <input
                type="email"
                placeholder="Your email address"
                className="bg-transparent border-none outline-none text-sm px-4 w-full placeholder:text-white/30"
              />
              <button className="bg-secondary text-primary p-2 rounded-xl hover:scale-105 transition-transform active:scale-95">
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 text-center flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/40 text-xs font-montserrat uppercase tracking-[0.2em]">
            © 2026 Mahdul Quran Wa Sunnah. All rights reserved.
          </p>
          <div className="flex gap-8 text-white/40 text-[10px] uppercase tracking-[0.1em] font-bold">
            <button 
              onClick={() => onLegalClick('privacy')}
              className="hover:text-white transition-colors cursor-pointer bg-transparent border-none p-0 uppercase font-bold tracking-widest"
            >
              Privacy Policy
            </button>
            <button 
              onClick={() => onLegalClick('terms')}
              className="hover:text-white transition-colors cursor-pointer bg-transparent border-none p-0 uppercase font-bold tracking-widest"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
