import { Camera } from "lucide-react";
import { motion } from "motion/react";

const placeholders = Array.from({ length: 6 }, (_, i) => i + 1);

export default function Gallery() {
  return (
    <div className="bg-ivory-dark section-padding">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-gold text-sm font-medium tracking-widest uppercase mb-2">
            Our Work
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-charcoal font-bold mb-2">
            Gallery
          </h2>
          <p className="text-charcoal-light text-sm md:text-base mb-4">
            A glimpse of our catering work
          </p>
          <div className="gold-divider" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {placeholders.map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              data-ocid={`gallery.item.${i}`}
              className="aspect-square rounded-2xl bg-beige border-2 border-dashed border-beige-dark flex flex-col items-center justify-center gap-3 hover:border-gold/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-charcoal/10 flex items-center justify-center">
                <Camera size={22} className="text-charcoal/40" />
              </div>
              <p className="text-charcoal/40 text-sm font-medium text-center px-4">
                Photo Coming Soon
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
