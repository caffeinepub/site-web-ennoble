import { MapPin, Phone } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Price List", href: "#price-list" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer className="bg-charcoal text-white">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/uploads/10-1.JPG"
                alt="Ganpati Caterers logo"
                className="h-12 w-12 rounded-full object-cover border-2 border-gold"
              />
              <span className="font-serif font-bold text-xl text-white">
                Ganpati Caterers
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Premium pure veg catering for weddings, birthday parties and all
              special occasions in Kolkata since 1996.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-semibold text-gold mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    data-ocid="footer.link"
                    className="text-white/60 hover:text-gold text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address */}
          <div>
            <h4 className="font-serif font-semibold text-gold mb-4">Address</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-gold flex-shrink-0 mt-0.5" />
                <p className="text-white/60 text-sm leading-relaxed">
                  48A, Opposite Quest Mall, Syed Amir Ali Avenue,
                  <br />
                  Circus Avenue, Kolkata-700017
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-gold flex-shrink-0" />
                <a
                  href="tel:+919830150390"
                  data-ocid="footer.link"
                  className="text-white/60 hover:text-gold text-sm transition-colors"
                >
                  98301 50390
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-white/40 text-xs text-center">
            © {year} Ganpati Caterers. All rights reserved.
          </p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/40 hover:text-gold text-xs transition-colors"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
