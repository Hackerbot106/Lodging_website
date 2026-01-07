import { motion } from "framer-motion";
import { Wifi, Car, Coffee, Flame, Mountain, UtensilsCrossed } from "lucide-react";

const amenities = [
  { icon: Wifi, label: "Free Wi-Fi" },
  { icon: Car, label: "Free Parking" },
  { icon: Coffee, label: "Morning Coffee" },
  { icon: Flame, label: "Fire Pits" },
  { icon: Mountain, label: "Trail Access" },
  { icon: UtensilsCrossed, label: "On-Site Grill" },
];

export const AmenitiesSection = () => {
  return (
    <section className="py-12 bg-primary">
      <div className="container mx-auto">
        <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
          {amenities.map((amenity, index) => (
            <motion.div
              key={amenity.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-12 h-12 bg-primary-foreground/10 rounded-full flex items-center justify-center mb-2">
                <amenity.icon className="w-5 h-5 text-secondary" />
              </div>
              <span className="font-body text-small text-primary-foreground">
                {amenity.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
