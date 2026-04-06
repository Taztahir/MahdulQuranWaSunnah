import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
            <div className="relative rounded-[3rem] overflow-hidden shadow-2xl border-4 border-primary/5">
              <img 
                src="/assets/quran-hand.png" 
                alt="Connecting with the Quran" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-8">
              Deepen Your Journey <br />
              <span className="text-secondary drop-shadow-sm">With the Holy Word</span>
            </h2>
            <p className="text-primary/70 font-montserrat text-lg mb-8 leading-relaxed">
              At Mahdul Quran Wa Sunnah, we provide a sanctuary for spiritual growth. Our institute is dedicated to the preservation of the Holy Quran and the Sunnah of Prophet Muhammad (ﷺ).
            </p>
            <p className="text-primary/70 font-montserrat text-lg mb-10 leading-relaxed italic">
              "The best amongst you are those who learn the Qur'an and teach it." - Sahih Bukhari
            </p>
            
            <ul className="space-y-4 mb-12">
              <li className="flex items-center gap-4 text-primary font-bold">
                <span className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center text-white text-xs">✓</span>
                Expert Tutors with Ijazah
              </li>
              <li className="flex items-center gap-4 text-primary font-bold">
                <span className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center text-white text-xs">✓</span>
                Modern & Practical Curriculum
              </li>
              <li className="flex items-center gap-4 text-primary font-bold">
                <span className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center text-white text-xs">✓</span>
                Global Community of Learners
              </li>
            </ul>

            <a 
              href="https://wa.me/2348050908708?text=Assalamu%20Alaikum%2C%20I%20would%20like%20to%20inquire%20about%20the%20classes%20at%20Mahdul%20Quran%20Wa%20Sunnah." 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-primary"
            >
              Learn More on WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
