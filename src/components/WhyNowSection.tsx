import { motion } from "framer-motion";
import { BedDouble, UtensilsCrossed, MapPin } from "lucide-react";

const reasons = [
  {
    icon: MapPin,
    title: "Skip the Park Chaos",
    description: "Stay just 15 minutes from the action, but far from the overpriced, overbooked crowds inside the park.",
  },
  {
    icon: BedDouble,
    title: "Sleep Like You Mean It",
    description: "After 10 hours of hiking, you deserve a real bed with real sheets — not a cramped tent or a noisy motel.",
  },
  {
    icon: UtensilsCrossed,
    title: "Eat Something Worth Remembering",
    description: "Our grill serves fire-kissed steaks and Montana-sized portions. No more sad park cafeteria food.",
  },
];

export const WhyNowSection = () => {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-section text-primary mb-4">
            Why Stay With Us?
          </h2>
          <p className="font-body text-body-lg text-muted-foreground max-w-2xl mx-auto">
            Yellowstone is exhausting. Your accommodation shouldn't be.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-card p-8 rounded-lg shadow-card text-center"
            >
              <div className="w-14 h-14 bg-secondary/30 rounded-full flex items-center justify-center mx-auto mb-5">
                <reason.icon className="w-7 h-7 text-cta" />
              </div>
              <h3 className="font-heading text-card-title text-primary mb-3">
                {reason.title}
              </h3>
              <p className="font-body text-body text-muted-foreground">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
