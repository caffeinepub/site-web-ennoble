import { Award, Heart, Users } from "lucide-react";
import { motion } from "motion/react";

const highlights = [
  { icon: Award, label: "30+ Years", desc: "Of trusted experience" },
  { icon: Users, label: "1000+", desc: "Events catered" },
  { icon: Heart, label: "Pure Veg", desc: "Always fresh, always veg" },
];

export default function About() {
  return (
    <div className="bg-ivory section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-gold text-sm font-medium tracking-widest uppercase mb-2">
            Our Story
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-charcoal font-bold mb-4">
            About Us
          </h2>
          <div className="gold-divider" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-serif text-2xl text-charcoal font-semibold mb-4">
              Ganpati Caterers — Circus Avenue, Kolkata
            </h3>
            <p className="text-charcoal-light leading-relaxed mb-6">
              Ganpati caterers in circus avenue, Kolkata is a reputable catering
              company that has been providing high-quality exceptional catering
              services for many years. The company has a team of skilled and
              experienced chefs who are proficient in a variety of cuisines,
              ensuring diverse high-quality experience.
            </p>
            <p className="text-charcoal-light leading-relaxed mb-8">
              From intimate birthday celebrations to grand wedding receptions,
              we bring the finest pure vegetarian cuisine crafted with locally
              sourced ingredients and time-honoured recipes passed down through
              generations.
            </p>
            <a
              href="#contact"
              data-ocid="about.primary_button"
              className="btn-gold inline-flex"
            >
              Get in Touch
            </a>
          </motion.div>

          {/* Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-1 gap-6"
          >
            {highlights.map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="flex items-center gap-5 bg-white rounded-2xl p-6 shadow-warm border border-beige"
              >
                <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center flex-shrink-0">
                  <Icon size={24} className="text-gold" />
                </div>
                <div>
                  <p className="font-serif text-xl font-bold text-charcoal">
                    {label}
                  </p>
                  <p className="text-charcoal-light text-sm">{desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
