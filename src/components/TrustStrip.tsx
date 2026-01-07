import { motion } from "framer-motion";
import { Star, Award, MapPin, Users } from "lucide-react";

const trustItems = [
  { icon: Star, label: "4.9 Rating", sublabel: "500+ Reviews" },
  { icon: Award, label: "Best of Montana", sublabel: "2025 Winner" },
  { icon: MapPin, label: "15 Minutes", sublabel: "to Yellowstone" },
  { icon: Users, label: "Family Owned", sublabel: "Since 1987" },
];

export const TrustStrip = () => {
  return (
    <section className="py-8 bg-primary">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {trustItems.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <item.icon className="w-6 h-6 text-secondary mb-2" />
              <div className="font-heading text-card-title text-primary-foreground">{item.label}</div>
              <div className="font-body text-small text-muted">{item.sublabel}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
