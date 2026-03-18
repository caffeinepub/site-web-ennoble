import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Cake, Globe, Heart } from "lucide-react";
import { motion } from "motion/react";

const occasions = [
  {
    icon: Cake,
    title: "Birthday Party",
    description:
      "Make every birthday memorable with our specially curated birthday party catering packages. From finger foods and starters to grand spreads, we ensure a delightful experience for guests of all ages.",
    features: [
      "Custom birthday menus",
      "Themed decorative food",
      "Live counter stations",
      "Dessert spreads",
    ],
  },
  {
    icon: Heart,
    title: "Wedding",
    description:
      "Your wedding deserves nothing but the finest. Our wedding catering service offers elaborate multi-course pure veg menus crafted to perfection for your most special day.",
    features: [
      "Elaborate multi-course menus",
      "Traditional & fusion cuisine",
      "Experienced service staff",
      "Customisable packages",
    ],
  },
];

const specialties = [
  {
    icon: Globe,
    title: "Continental",
    description:
      "Expand your guests' palates with our expertly prepared continental cuisine — from creamy pastas and gourmet salads to delicate soups and international delicacies, all pure vegetarian.",
    features: [
      "Pasta & risotto stations",
      "Gourmet salad bars",
      "Continental starters",
      "International desserts",
    ],
  },
];

function ServiceCard({
  icon: Icon,
  title,
  description,
  features,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  features: string[];
}) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-warm border border-beige hover:border-gold/40 transition-all duration-200">
      <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mb-4">
        <Icon size={26} className="text-gold" />
      </div>
      <h3 className="font-serif text-xl font-bold text-charcoal mb-3">
        {title}
      </h3>
      <p className="text-charcoal-light text-sm leading-relaxed mb-4">
        {description}
      </p>
      <ul className="space-y-1">
        {features.map((f) => (
          <li
            key={f}
            className="text-sm text-charcoal-light flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gold inline-block flex-shrink-0" />
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Services() {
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
            What We Offer
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-charcoal font-bold mb-2">
            Our Services
          </h2>
          <p className="text-charcoal-light max-w-xl mx-auto text-sm md:text-base mb-4">
            Caterer delighting guests with premium pure veg catering for
            unforgettable birthday parties and enchanting weddings.
          </p>
          <div className="gold-divider" />
        </motion.div>

        <Tabs defaultValue="occasion" className="w-full">
          <TabsList className="mx-auto flex w-fit mb-10 bg-beige rounded-full p-1">
            <TabsTrigger
              value="occasion"
              data-ocid="services.tab"
              className="rounded-full px-6 py-2 data-[state=active]:bg-gold data-[state=active]:text-charcoal font-medium"
            >
              Occasion
            </TabsTrigger>
            <TabsTrigger
              value="specialties"
              data-ocid="services.tab"
              className="rounded-full px-6 py-2 data-[state=active]:bg-gold data-[state=active]:text-charcoal font-medium"
            >
              Caterer Specialties
            </TabsTrigger>
          </TabsList>

          <TabsContent value="occasion">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="grid md:grid-cols-2 gap-6"
            >
              {occasions.map((s) => (
                <ServiceCard key={s.title} {...s} />
              ))}
            </motion.div>
          </TabsContent>

          <TabsContent value="specialties">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {specialties.map((s) => (
                <ServiceCard key={s.title} {...s} />
              ))}
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
