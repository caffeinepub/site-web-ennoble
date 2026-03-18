import { MessageCircle, Phone, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Message sent! We'll get back to you shortly.");
      setForm({ name: "", phone: "", message: "" });
    }, 1000);
  }

  return (
    <div className="bg-ivory-dark section-padding">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-gold text-sm font-medium tracking-widest uppercase mb-2">
            Reach Out
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-charcoal font-bold mb-2">
            Contact Us
          </h2>
          <div className="gold-divider" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <h3 className="font-serif text-xl font-semibold text-charcoal">
              Get in Touch
            </h3>
            <p className="text-charcoal-light text-sm leading-relaxed">
              Ready to make your event unforgettable? Call us, WhatsApp us, or
              fill the form and we'll respond promptly.
            </p>

            <a
              href="tel:+919830150390"
              data-ocid="contact.primary_button"
              className="flex items-center gap-4 bg-white rounded-xl p-4 border border-beige shadow-warm hover:border-gold/40 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center flex-shrink-0">
                <Phone size={20} className="text-gold" />
              </div>
              <div>
                <p className="text-xs text-charcoal-light mb-0.5">Call us</p>
                <p className="font-semibold text-charcoal">98301 50390</p>
              </div>
            </a>

            <a
              href="https://wa.me/919830150390"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="contact.secondary_button"
              className="flex items-center gap-4 bg-white rounded-xl p-4 border border-beige shadow-warm hover:border-green-500/40 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-green-50 border border-green-200 flex items-center justify-center flex-shrink-0">
                <MessageCircle size={20} className="text-green-600" />
              </div>
              <div>
                <p className="text-xs text-charcoal-light mb-0.5">WhatsApp</p>
                <p className="font-semibold text-charcoal">+91 98301 50390</p>
              </div>
            </a>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <form
              onSubmit={handleSubmit}
              data-ocid="contact.modal"
              className="bg-white rounded-2xl p-6 shadow-warm border border-beige space-y-4"
            >
              <div>
                <label
                  className="block text-sm font-medium text-charcoal mb-1.5"
                  htmlFor="name"
                >
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  data-ocid="contact.input"
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  className="w-full border border-beige rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 bg-ivory"
                  placeholder="e.g. Rakesh Sharma"
                />
              </div>
              <div>
                <label
                  className="block text-sm font-medium text-charcoal mb-1.5"
                  htmlFor="phone"
                >
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  data-ocid="contact.input"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, phone: e.target.value }))
                  }
                  className="w-full border border-beige rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 bg-ivory"
                  placeholder="e.g. 98765 43210"
                />
              </div>
              <div>
                <label
                  className="block text-sm font-medium text-charcoal mb-1.5"
                  htmlFor="message"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  data-ocid="contact.textarea"
                  value={form.message}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, message: e.target.value }))
                  }
                  className="w-full border border-beige rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold/40 bg-ivory resize-none"
                  placeholder="Tell us about your event..."
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                data-ocid="contact.submit_button"
                className="w-full btn-gold flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <Send size={16} />
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
