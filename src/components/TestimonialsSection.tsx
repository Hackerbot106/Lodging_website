
"use client";

import { motion } from "framer-motion";
import {
  staggerContainer,
  cardItem,
  viewportConfig,
} from "./animations";

/**
 * TESTIMONIALS SECTION
 * 
 * This section builds social proof (trust).
 * Psychology:
 * - Real quotes from real people
 * - Staggered appearance makes testimonials feel curated
 * - Star ratings add credibility
 * - Avatars add personality
 * 
 * Each testimonial should feel like:
 * "This person loved it enough to share publicly"
 */

interface Testimonial {
  text: string;
  name: string;
  role: string;
  initials: string;
  stars: number;
}

const testimonials: Testimonial[] = [
  {
    text: "Best meal after a 12-hour Yellowstone adventure. The ribeye was absolutely flawless. Service was impeccable.",
    name: "Sarah M.",
    role: "Family Travelers",
    initials: "SM",
    stars: 5,
  },
  {
    text: "Cozy rooms and world-class service. This place felt like home away from home. We'll definitely return.",
    name: "David P.",
    role: "Solo Explorer",
    initials: "DP",
    stars: 5,
  },
  {
    text: "Perfect stop after hiking all day. The grill was still smoking when we arrived—incredible atmosphere.",
    name: "Laura T.",
    role: "Adventure Seeker",
    initials: "LT",
    stars: 5,
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-accent/10">
      <div className="max-w-6xl mx-auto px-6">

        {/* SECTION TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          className="text-section text-center font-heading mb-16 text-foreground"
        >
          What Our Guests Say
        </motion.h2>

        {/* 
          TESTIMONIALS GRID
          - Same pattern as accommodations and menu
          - staggerContainer + cardItem variants
          - 3 columns on desktop, 1 on mobile
          - Each card has border-left accent (brand color)
        */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportConfig}
          className="grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              variants={cardItem}
              className="bg-card shadow-card rounded-xl p-8 hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 border-l-4 border-cta"
            >
              {/* 
                STAR RATING
                - Animated line-fill effect
                - Initial: width 0 (no stars visible)
                - whileInView: width 100% (all stars visible)
                - Overflow: hidden (reveals stars left-to-right)
                - Color: amber-500 (yellow gold)
                
                Why this animation?
                - Creates sense of "filling up" with quality
                - Eye follows left-to-right naturally
                - Quick but not instant (feels premium)
                - Duration: 0.6s (not rushed)
              */}
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={viewportConfig}
                className="text-amber-500 text-xl mb-4 overflow-hidden whitespace-nowrap"
              >
                ★★★★★
              </motion.div>

              {/* TESTIMONIAL QUOTE */}
              <p className="text-body text-foreground/80 italic mb-6">
                "{t.text}"
              </p>

              {/* AVATAR + NAME/ROLE */}
              <div className="flex items-center gap-3">
                {/* 
                  AVATAR CIRCLE
                  - Width/height: w-12 h-12 (48px)
                  - Background: cta color (fire orange)
                  - Text: cta-foreground (cream)
                  - Font: bold, small (person's initials)
                  - Border-radius: rounded-full (perfect circle)
                  - Flexbox: centered content
                  
                  Example: "Sarah M." → "SM"
                */}
                <div className="w-12 h-12 rounded-full bg-cta text-cta-foreground flex items-center justify-center font-bold text-sm flex-shrink-0">
                  {t.initials}
                </div>
                <div>
                  <p className="font-bold text-foreground text-sm">{t.name}</p>
                  <p className="text-small text-foreground/60">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
