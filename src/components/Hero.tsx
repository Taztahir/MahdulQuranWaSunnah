import { motion, type Variants } from 'framer-motion';

const Hero = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.8
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section className="relative py-10 flex items-center justify-center overflow-hidden">
      {/* Background with Mosque image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-[10s] hover:scale-110"
        style={{
          backgroundImage: `url('/assets/hero-bg.png')`,
          filter: 'brightness(0.9) contrast(1.1)'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-surface/40 via-transparent to-surface/80 z-10" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-20 text-center px-6 max-w-5xl"
      >
        <motion.p
          variants={itemVariants}
          className="text-primary font-playfair mt-20 italic text-xl md:text-2xl mb-2"
        >
          Presents
        </motion.p>

        <motion.h2
          variants={itemVariants}
          className="text-5xl md:text-8xl font-playfair font-black text-primary leading-tight mb-4 drop-shadow-xl"
        >
          Recite the <span className="text-secondary drop-shadow-[0_2px_2px_rgba(0,0,0,0.3)]">QUR'AN</span>
          <br />
          <div className="flex items-center justify-center gap-4 mt-2">
            <span className="text-primary">with</span>
            <div className="bg-secondary text-primary px-6 py-2 rounded-full transform rotate-[-2deg] shadow-lg text-4xl md:text-6xl border-2 border-primary/20">
              Ease
            </div>
          </div>
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="max-w-2xl mx-auto text-primary/80 font-montserrat text-lg mb-10 leading-relaxed font-medium bg-white/40 backdrop-blur-sm p-4 rounded-xl border border-white/40 shadow-sm"
        >
          Join our enriching learning program designed to help you improve your connection with the Qur'an through expert guidance and modern teaching methods.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#features" className="btn-primary w-full sm:w-auto text-lg px-12 group">
            Explore Programs
            <span className="inline-block transition-transform transform group-hover:translate-x-1 ml-2">→</span>
          </a>
          <a href="https://wa.me/2348050908708?text=Assalamu%20Alaikum%2C%20I%20would%20like%20to%20inquire%20about%20the%20classes%20at%20Mahdul%20Quran%20Wa%20Sunnah." target="_blank" rel="noopener noreferrer" className="btn-secondary w-full sm:w-auto text-lg px-12 border-2 border-primary/10">
            Enroll Today
          </a>
        </motion.div>
      </motion.div>

      {/* Decorative Islamic Pattern (Subtle) */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-[url('https://www.transparenttextures.com/patterns/islamic-art.png')] opacity-10 pointer-events-none" />
    </section>
  );
};

export default Hero;
