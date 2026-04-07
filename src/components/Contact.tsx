import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { Instagram, Facebook, TikTok } from './SocialIcons';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          <motion.div
            initial={{ x: -25, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/3"
          >
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-8 leading-tight">
              Get in Touch <br />
              <span className="text-secondary">With Us</span>
            </h2>
            <p className="text-primary/70 font-montserrat text-lg mb-12 leading-relaxed font-medium">
              We're here to help you start your spiritual journey today. Feel free to contact us through any of these channels.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-secondary shadow-lg group-hover:bg-primary group-hover:text-white transition-all transform group-hover:scale-110">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-primary/40 uppercase tracking-widest mb-1">Call Us</p>
                  <a href="tel:+2348050908708" className="text-xl font-bold text-primary hover:text-secondary transition-colors">
                    +234 805 090 8708
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-secondary shadow-lg group-hover:bg-primary group-hover:text-white transition-all transform group-hover:scale-110">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-primary/40 uppercase tracking-widest mb-1">Email Us</p>
                  <a href="mailto:instituteofthequranandthesunna@gmail.com" className="text-xl font-bold text-primary hover:text-secondary transition-colors block leading-tight">
                    instituteofthequranand <br /> thesunna@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-secondary shadow-lg group-hover:bg-primary group-hover:text-white transition-all transform group-hover:scale-110">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-primary/40 uppercase tracking-widest mb-1">Location</p>
                  <p className="text-xl font-bold text-primary">Online</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-12">
              <a href="https://www.instagram.com/iotqats?igsh=MWtmOXlmOWsybGQyMQ==" className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm hover:bg-primary hover:text-white transition-all transform hover:-translate-y-2">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.facebook.com/share/18gTNgm7Eu/" className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm hover:bg-primary hover:text-white transition-all transform hover:-translate-y-2">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.tiktok.com/@iotqats" className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-primary shadow-sm hover:bg-primary hover:text-white transition-all transform hover:-translate-y-2">
                <TikTok className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 25, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-2/3 bg-white p-8 md:p-12 rounded-[3.5rem] shadow-2xl shadow-primary/5 border border-primary/5 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full -mr-16 -mt-16 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary/5 rounded-full -ml-16 -mb-16 blur-3xl pointer-events-none" />

            <form className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-sm font-bold text-primary block px-4">Your Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full h-14 bg-surface rounded-2xl px-6 focus:outline-none focus:ring-2 focus:ring-secondary/50 font-medium text-primary shadow-sm border border-primary/5"
                />
              </div>

              <div className="space-y-3">
                <label className="text-sm font-bold text-primary block px-4">Your Email</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full h-14 bg-surface rounded-2xl px-6 focus:outline-none focus:ring-2 focus:ring-secondary/50 font-medium text-primary shadow-sm border border-primary/5"
                />
              </div>

              <div className="space-y-3 md:col-span-2">
                <label className="text-sm font-bold text-primary block px-4">Your Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your learning goals..."
                  className="w-full bg-surface rounded-2xl p-6 focus:outline-none focus:ring-2 focus:ring-secondary/50 font-medium text-primary shadow-sm border border-primary/5 resize-none"
                />
              </div>

              <button className="md:col-span-2 group flex items-center justify-center gap-3 bg-primary text-white w-full py-5 rounded-3xl font-bold text-xl hover:bg-secondary active:scale-[0.98] transition-all shadow-xl shadow-primary/20 hover:shadow-secondary/30">
                Send Message
                <Send className="w-6 h-6 transition-transform group-hover:translate-x-2 group-hover:-translate-y-2" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
