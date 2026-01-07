import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import grillSteak from "@/assets/grill-steak.jpg";

const menuItems = [
  { name: "Yellowstone Ribeye", description: "14oz Montana beef, fire-grilled", price: "$38" },
  { name: "Bison Burger", description: "Local bison, smoked cheddar, caramelized onions", price: "$22" },
  { name: "Trout Almondine", description: "Fresh rainbow trout, brown butter, toasted almonds", price: "$28" },
  { name: "Grilled Elk Medallions", description: "Wild game specialty, huckleberry reduction", price: "$42" },
  { name: "Campfire S'mores Skillet", description: "Housemade graham crackers, torched marshmallow", price: "$12" },
];

export const MenuSection = () => {
  return (
    <section id="menu" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-2 md:order-1"
          >
            <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-card">
              <img
                src={grillSteak}
                alt="Perfectly grilled ribeye steak on rustic wooden board"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="order-1 md:order-2"
          >
            <h2 className="font-heading text-section text-primary mb-4">
              Our Signature Grill
            </h2>
            <p className="font-body text-body-lg text-muted-foreground mb-8">
              After a day exploring Yellowstone's wonders, you deserve a meal that matches the experience. Our grill serves Montana-sized portions of locally-sourced beef, bison, and fresh-caught trout.
            </p>

            <div className="space-y-4 mb-8">
              {menuItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex justify-between items-start border-b border-border pb-3"
                >
                  <div>
                    <h4 className="font-heading text-lg text-primary">{item.name}</h4>
                    <p className="font-body text-small text-muted-foreground">{item.description}</p>
                  </div>
                  <span className="font-body text-price text-cta ml-4">{item.price}</span>
                </motion.div>
              ))}
            </div>

            <Button variant="amber" size="lg">
              View Full Menu
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
