import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: "Ahmad Sulaiman",
    role: "Advanced Tajweed Student",
    content: "The method used at Mahdul Quran is truly transformative. My recitation has improved significantly in just three months.",
    rating: 5,
    avatar: "AS"
  },
  {
    name: "Fatima Zahra",
    role: "Parent of Hifz Student",
    content: "My children now look forward to their Quran classes. The instructors are patient, knowledgeable, and very professional.",
    rating: 5,
    avatar: "FZ"
  },
  {
    name: "Ibrahim Khalid",
    role: "Adult Learner",
    content: "I started as a complete beginner. Today, I can read the Quran with proper Tajweed. A truly life-changing experience.",
    rating: 5,
    avatar: "IK"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-secondary font-playfair font-bold text-sm tracking-[0.3em] uppercase mb-4 block"
          >
            Testimonials
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-4">
            Hear From Our Community
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-6 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-primary/5 hover:shadow-2xl hover:shadow-primary/10 transition-all border border-primary/5 group"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-lg">
                  {t.avatar}
                </div>
                <Quote className="text-secondary/20 w-12 h-12" />
              </div>
              
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-secondary text-secondary" />
                ))}
              </div>

              <p className="text-primary/70 font-montserrat leading-relaxed mb-6 italic">
                "{t.content}"
              </p>

              <div>
                <h4 className="font-bold text-primary text-lg">{t.name}</h4>
                <p className="text-secondary/60 text-sm font-medium">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
