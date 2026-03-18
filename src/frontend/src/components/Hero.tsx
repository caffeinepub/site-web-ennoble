import { Phone, Star, UtensilsCrossed } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const testimonials = [
  {
    name: "Priya Sharma",
    text: "Ganpati Caterers made our daughter's wedding absolutely unforgettable. The food was exquisite and the service impeccable. Highly recommend!",
    rating: 5,
  },
  {
    name: "Rajesh Agarwal",
    text: "We hired them for a corporate event of 500 guests. Every dish was perfectly prepared. The team is professional and punctual.",
    rating: 5,
  },
  {
    name: "Anita Bose",
    text: "Best pure veg caterers in Kolkata! Our birthday party was a huge hit thanks to their delicious food and attentive staff.",
    rating: 5,
  },
];

const STAR_KEYS = ["star-1", "star-2", "star-3", "star-4", "star-5"];

export default function Hero() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <div className="relative min-h-screen flex flex-col">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/assets/generated/hero-banquet-hall.dim_1400x800.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-dark-green/80" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 pt-20 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <img
            src="/assets/uploads/10-1.JPG"
            alt="Ganpati Caterers - OG Caterers Sanjay Ganpati logo"
            className="w-36 h-36 md:w-48 md:h-48 rounded-full object-cover border-4 border-gold shadow-gold-lg mx-auto"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-white font-serif text-2xl md:text-4xl lg:text-5xl font-bold max-w-4xl leading-tight mb-4"
        >
          Caterer delighting guests with{" "}
          <span className="text-gold">premium pure veg catering</span> for
          unforgettable birthday parties and enchanting weddings.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="text-beige text-base md:text-lg max-w-2xl mb-8 italic font-serif"
        >
          Indulge in opulent vegetarian feasts where over three decades of trust
          and mastery intertwine with us.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 mb-10"
        >
          <a
            href="tel:+919830150390"
            data-ocid="hero.primary_button"
            className="btn-gold flex items-center justify-center gap-2 text-base px-8 py-4"
          >
            <Phone size={18} />
            Call Now
          </a>
          <a
            href="#price-list"
            data-ocid="hero.secondary_button"
            className="btn-outline-gold flex items-center justify-center gap-2 text-base px-8 py-4"
          >
            <UtensilsCrossed size={18} />
            View Menu
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {[
            "Since 1996",
            "Catered 1000+ Persons",
            "Price for Two \u20b9200",
            "\ud83c\udf3f Pure Veg",
          ].map((badge) => (
            <span
              key={badge}
              className="bg-gold/20 border border-gold/40 text-gold px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm"
            >
              {badge}
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="w-full max-w-2xl"
        >
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
            <div className="flex justify-center gap-1 mb-3">
              {STAR_KEYS.slice(0, testimonials[activeTestimonial].rating).map(
                (key) => (
                  <Star key={key} size={16} className="fill-gold text-gold" />
                ),
              )}
            </div>
            <p className="text-white/90 italic mb-4 text-sm md:text-base">
              "{testimonials[activeTestimonial].text}"
            </p>
            <p className="text-gold font-semibold text-sm">
              — {testimonials[activeTestimonial].name}
            </p>

            <div className="flex justify-center gap-2 mt-4">
              {testimonials.map((t, i) => (
                <button
                  type="button"
                  key={t.name}
                  onClick={() => setActiveTestimonial(i)}
                  data-ocid="hero.toggle"
                  className={`h-2 rounded-full transition-all ${
                    i === activeTestimonial ? "bg-gold w-6" : "bg-white/40 w-2"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
