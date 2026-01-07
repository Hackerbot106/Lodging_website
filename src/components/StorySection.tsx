import { motion } from "framer-motion";
import ownerPortrait from "@/assets/owner-portrait.jpg";

export const StorySection = () => {
  return (
    <section id="story" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square rounded-lg overflow-hidden shadow-card">
              <img
                src={ownerPortrait}
                alt="Lodge owners Bob and Mary standing in front of the fireplace"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-secondary rounded-lg -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="font-heading text-section text-primary mb-6">
              Our Story
            </h2>
            <p className="font-body text-body-lg text-foreground mb-4 leading-relaxed">
              When Bob and Mary Mitchell first laid eyes on this land back in 1987, they knew they'd found something special. Just a stone's throw from Yellowstone's North Entrance, surrounded by towering pines and Montana's big sky, they built more than a lodge — they built a home.
            </p>
            <p className="font-body text-body text-muted-foreground mb-6 leading-relaxed">
              Three decades later, their children run the grill while grandkids help set tables. Every guest who walks through our doors becomes part of that story. We're not fancy, but we're real — and that's exactly what tired travelers need after a long day exploring the world's first national park.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-0.5 bg-cta" />
              <span className="font-heading text-lg text-cta italic">
                "Welcome home, friend."
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
