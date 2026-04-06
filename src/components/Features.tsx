import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Users, Clock, Globe, Heart, ShieldCheck, Stars } from 'lucide-react';

const programs = [
  { 
    title: "Qur'an Memorization (Hifz)", 
    icon: <BookOpen className="w-8 h-8 text-secondary" />, 
    desc: "A structured program to help you memorize the Holy Qur'an with confidence and retention."
  },
  { 
    title: "Tajweed Rules & Application", 
    icon: <ShieldCheck className="w-8 h-8 text-secondary" />, 
    desc: "Master the art of correct pronunciation (Makharij) and recitation rules with expert guidance."
  },
  { 
    title: "Arabic Reading & Pronunciation", 
    icon: <GraduationCap className="w-8 h-8 text-secondary" />, 
    desc: "Learn to read and speak Arabic fluently, from basic alphabets to advanced sentences."
  },
  { 
    title: "Daily Qur'an Practice Sessions", 
    icon: <Clock className="w-8 h-8 text-secondary" />, 
    desc: "Consistent daily sessions to build a habit of recitation and spiritual discipline."
  },
  { 
    title: "One-on-One Guidance", 
    icon: <Users className="w-8 h-8 text-secondary" />, 
    desc: "Personalized attention from qualified instructors tailored to your individual pace."
  },
  { 
    title: "Beginner to Advanced Classes", 
    icon: <Stars className="w-8 h-8 text-secondary" />, 
    desc: "Whether you're starting from scratch or refining your skills, we have the right level for you."
  },
  { 
    title: "Flexible Online Learning", 
    icon: <Globe className="w-8 h-8 text-secondary" />, 
    desc: "Learn from anywhere in the world with our interactive and accessible online platform."
  },
  { 
    title: "Spiritual Growth & Islamic Etiquette", 
    icon: <Heart className="w-8 h-8 text-secondary" />, 
    desc: "Enrich your character with the Sunnah and the timeless values of Islamic etiquettes."
  }
];

const Features = () => {
  return (
    <section id="features" className="py-24 bg-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-4">
            Enriching Programs
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-6 rounded-full" />
          <p className="text-primary/60 font-montserrat max-w-2xl mx-auto text-lg">
            We offer a comprehensive range of Islamic education programs designed to elevate your knowledge and spiritual connection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((prog, index) => (
            <motion.div
              key={index}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="bg-white p-8 rounded-[2rem] border border-primary/5 hover:border-secondary/30 hover:shadow-2xl hover:shadow-secondary/10 transition-all duration-300 group"
            >
              <div className="bg-primary/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                {prog.icon}
              </div>
              <h3 className="text-xl font-bold text-primary mb-4">{prog.title}</h3>
              <p className="text-primary/60 text-sm leading-relaxed">{prog.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
