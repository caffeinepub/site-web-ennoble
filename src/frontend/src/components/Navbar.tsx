import { Menu, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Price List", href: "#price-list" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-ivory shadow-warm border-b border-beige" : "bg-ivory/95"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <a
          href="#home"
          className="flex items-center gap-3"
          data-ocid="nav.link"
        >
          <img
            src="/assets/uploads/10-1.JPG"
            alt="Ganpati Caterers logo with Ganesha"
            className="h-10 w-10 rounded-full object-cover border-2 border-gold"
          />
          <span className="font-serif font-bold text-charcoal text-lg leading-tight">
            Ganpati Caterers
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-ocid="nav.link"
              className="text-charcoal-light hover:text-gold transition-colors text-sm font-medium"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="tel:+919830150390"
          data-ocid="nav.primary_button"
          className="hidden md:flex items-center gap-2 btn-gold text-sm"
        >
          <Phone size={16} />
          Call Now
        </a>

        <button
          type="button"
          className="lg:hidden p-2 text-charcoal"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          data-ocid="nav.toggle"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-ivory border-t border-beige"
          >
            <nav className="flex flex-col px-4 py-4 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid="nav.link"
                  onClick={() => setIsOpen(false)}
                  className="py-3 px-2 text-charcoal font-medium hover:text-gold border-b border-beige/50 last:border-0"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="tel:+919830150390"
                data-ocid="nav.primary_button"
                className="mt-3 btn-gold text-center"
              >
                <Phone size={16} className="inline mr-2" />
                Call Now
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
