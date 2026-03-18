import { ChevronDown, Mail, MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const TOTAL_PACKAGES = 53;

const packages = Array.from({ length: TOTAL_PACKAGES }, (_, i) => ({
  id: i + 1,
  name: `Caterer Package ${i + 1}`,
}));

function PackageRow({ pkg }: { pkg: { id: number; name: string } }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-beige rounded-xl overflow-hidden mb-2">
      <button
        type="button"
        className="w-full flex items-center justify-between px-5 py-4 bg-white hover:bg-ivory transition-colors text-left"
        onClick={() => setOpen(!open)}
        data-ocid="price-list.button"
      >
        <span className="font-medium text-charcoal">
          <span className="text-gold font-bold mr-2">
            {String(pkg.id).padStart(2, "0")}.
          </span>
          {pkg.name}
        </span>
        <ChevronDown
          size={18}
          className={`text-gold flex-shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
          className="border-t border-beige bg-ivory px-5 py-4 flex flex-col sm:flex-row gap-3"
        >
          <p className="text-charcoal-light text-sm mb-3 sm:mb-0 flex-1">
            Contact us for detailed pricing and availability for {pkg.name}. We
            customise every package to suit your event&apos;s size and
            requirements.
          </p>
          <div className="flex gap-3">
            <a
              href={`mailto:ganpaticaterers@gmail.com?subject=Enquiry for ${pkg.name}`}
              data-ocid="price-list.button"
              className="flex items-center gap-2 bg-charcoal text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-charcoal-light transition-colors"
            >
              <Mail size={14} />
              Enquiry
            </a>
            <a
              href={`https://wa.me/919830150390?text=Hi, I am interested in ${pkg.name}`}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="price-list.button"
              className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-green-700 transition-colors"
            >
              <MessageCircle size={14} />
              WhatsApp
            </a>
          </div>
        </motion.div>
      )}
    </div>
  );
}

export default function PriceList() {
  return (
    <div className="bg-ivory section-padding">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-gold text-sm font-medium tracking-widest uppercase mb-2">
            Packages &amp; Pricing
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-charcoal font-bold mb-2">
            Our Price List
          </h2>
          <p className="text-charcoal-light text-sm md:text-base mb-4">
            Browse our {TOTAL_PACKAGES} catering packages. Click any package to
            enquire or contact us on WhatsApp.
          </p>
          <div className="gold-divider" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {packages.map((pkg) => (
            <PackageRow key={pkg.id} pkg={pkg} />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
