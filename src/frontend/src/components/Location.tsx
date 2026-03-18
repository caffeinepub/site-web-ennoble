import { Clock, MapPin, MessageCircle } from "lucide-react";
import { motion } from "motion/react";

export default function Location() {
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
            Find Us
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-charcoal font-bold mb-2">
            Location
          </h2>
          <div className="gold-divider" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-warm border border-beige"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3685.6!2d88.3639!3d22.5424!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDMyJzMyLjYiTiA4OMKwMjEnNTAuMCJF!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ganpati Caterers location map"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <MapPin size={18} className="text-gold" />
              </div>
              <div>
                <h3 className="font-serif font-semibold text-charcoal mb-1">
                  Address
                </h3>
                <p className="text-charcoal-light text-sm leading-relaxed">
                  48A, Opposite Quest Mall, Syed Amir Ali Avenue,
                  <br />
                  Circus Avenue, Kolkata-700017, West Bengal
                </p>
                <p className="text-charcoal-light text-sm mt-1 italic">
                  Situated opposite to Quest Mall in Circus Avenue, Kolkata.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Clock size={18} className="text-gold" />
              </div>
              <div>
                <h3 className="font-serif font-semibold text-charcoal mb-1">
                  Opening Hours
                </h3>
                <p className="text-charcoal-light text-sm">
                  24 Hours, 7 Days a Week
                </p>
              </div>
            </div>

            {/* WhatsApp */}
            <div className="bg-white rounded-2xl p-6 border border-beige shadow-warm">
              <h3 className="font-serif font-semibold text-charcoal mb-3">
                Contact via WhatsApp
              </h3>
              <p className="text-charcoal-light text-sm mb-4">
                Chat with us directly for quick enquiries, availability, and
                custom quotes.
              </p>
              <a
                href="https://wa.me/919830150390"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="location.primary_button"
                className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-full font-medium hover:bg-green-700 transition-colors"
              >
                <MessageCircle size={18} />
                WhatsApp Us
              </a>
              <p className="text-xs text-charcoal-light mt-3">
                Ganpati Caterers · Circus Avenue, Kolkata
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
