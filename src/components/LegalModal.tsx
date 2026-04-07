import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  const content = {
    privacy: {
      title: 'Privacy Policy',
      lastUpdated: 'April 2026',
      sections: [
        {
          heading: 'Introduction',
          text: 'Mahdul Quran Wa Sunnah ("we", "our", or "the Institute") is committed to protecting your privacy and ensuring a secure learning environment for our students and their families.'
        },
        {
          heading: 'Information We Collect',
          text: 'We collect personal information that you provide directly to us when you inquire about our classes or enroll in a program. This includes your name, email address, phone number, and any other information you choose to provide during the registration process.'
        },
        {
          heading: 'How We Use Your Information',
          text: 'The information we collect is used solely to manage course enrollments, facilitate communication regarding classes, process payments, and provide updates about our educational programs and spiritual insights.'
        },
        {
          heading: 'Data Security',
          text: 'We implement industry-standard technical and organizational security measures to protect your personal data from unauthorized access, disclosure, alteration, or destruction.'
        },
        {
          heading: 'Third-Party Services',
          text: 'We use official communication channels like WhatsApp to interact with students. While we follow strict confidentiality standards, we encourage users to review the privacy policies of these third-party platforms. We do not sell or lease your personal information to third-party marketers.'
        },
        {
          heading: 'Children\'s Privacy',
          text: 'As an educational institute, we serve students of all ages. For students under the age of 13, we require explicit parental or legal guardian consent before collecting or processing any personal information.'
        },
        {
          heading: 'Contact Us',
          text: 'If you have any questions or concerns regarding our privacy practices, please contact us at instituteofthequranandthesunna@gmail.com.'
        }
      ]
    },
    terms: {
      title: 'Terms of Service',
      lastUpdated: 'April 2026',
      sections: [
        {
          heading: 'Acceptance of Terms',
          text: 'By accessing our website and enrolling in our programs, you agree to be bound by these Terms of Service and all applicable laws and regulations.'
        },
        {
          heading: 'Code of Conduct',
          text: 'Students and parents are expected to maintain respectful behavior and adhere to Islamic values during all interactions with tutors and staff. Harassment, disruptive behavior, or inappropriate communication will not be tolerated and may lead to immediate termination of service without a refund.'
        },
        {
          heading: 'Enrollment & Scheduling',
          text: 'Enrollment is subject to tutor availability and the completion of our registration process. While we strive to maintain consistent schedules, we reserve the right to reschedule classes due to unforeseen circumstances.'
        },
        {
          heading: 'Cancellations & Rescheduling',
          text: 'Students must provide at least 24 hours\' notice for class cancellations to be eligible for a makeup session. Classes cancelled with less than 24 hours\' notice may be charged at the full rate.'
        },
        {
          heading: 'Payments & Refunds',
          text: 'Fee structures and billing cycles will be clearly communicated during the enrollment process. Tuition fees are generally non-refundable once classes for the term have commenced, except under exceptional circumstances reviewed by the Institute administration.'
        },
        {
          heading: 'Intellectual Property',
          text: 'All course materials, videos, and curriculum content provided are the intellectual property of Mahdul Quran Wa Sunnah and are intended for the personal use of the enrolled student only. Redistribution or reproduction of these materials is strictly prohibited.'
        },
        {
          heading: 'Limitation of Liability',
          text: 'Mahdul Quran Wa Sunnah is not liable for technical interruptions beyond our control or for the specific educational outcomes of individual students, though we are committed to providing the highest quality of instruction.'
        }
      ]
    }
  };

  const activeContent = content[type];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-100 flex items-center justify-center p-6 bg-primary/40 backdrop-blur-md"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-3xl max-h-[80vh] bg-white rounded-[3rem] shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 bg-white/80 backdrop-blur-sm px-8 md:px-12 py-6 border-b border-primary/5 flex items-center justify-between z-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-playfair font-bold text-primary italic">
                {activeContent.title}
              </h2>
              <p className="text-xs font-montserrat uppercase tracking-widest text-primary/40 font-bold mt-1">
                Last Updated: {activeContent.lastUpdated}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-primary/5 rounded-full transition-colors text-primary/60 hover:text-primary"
            >
              <X size={28} />
            </button>
          </div>

          {/* Body */}
          <div 
            className="px-8 md:px-12 py-10 overflow-y-auto max-h-[calc(80vh-100px)]"
            data-lenis-prevent
          >
            <div className="space-y-10">
              {activeContent.sections.map((section, index) => (
                <div key={index} className="group">
                  <h3 className="text-lg font-bold text-primary mb-3 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center text-sm font-black">
                      {index + 1}
                    </span>
                    {section.heading}
                  </h3>
                  <p className="text-primary/70 font-montserrat leading-relaxed pl-11">
                    {section.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-16 pt-8 border-t border-primary/5 text-center">
              <p className="text-primary/40 text-sm italic font-montserrat">
                "Knowledge is light, and the light of Allah is not given to a sinner." — Imam Ash-Shafi'i
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LegalModal;
