import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "motion/react";
import { useState } from "react";

const tabConfig = [
  { value: "veg", label: "🥦 Veg" },
  { value: "nonveg", label: "🍗 Non-Veg" },
  { value: "egg", label: "🥚 Egg" },
  { value: "drinks", label: "🍺 Drinks" },
];

export default function Menu() {
  const [activeTab, setActiveTab] = useState("veg");

  return (
    <section id="menu" className="bg-near-black py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-gold text-xs font-sans font-medium tracking-[0.3em] uppercase block mb-3">
            Explore Our Flavours
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-warm-white">
            Our <span className="text-gold">Menu</span>
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-4" />
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="flex w-full max-w-lg mx-auto bg-charcoal border border-gold/20 rounded-full p-1 gap-1">
            {tabConfig.map((tab) => (
              <TabsTrigger
                key={tab.value}
                value={tab.value}
                className="flex-1 rounded-full text-muted-cafe font-sans text-sm data-[state=active]:bg-gold data-[state=active]:text-near-black data-[state=active]:font-semibold transition-all"
                data-ocid="menu.tab"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
    </section>
  );
}
