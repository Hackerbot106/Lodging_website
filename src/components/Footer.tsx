
"use client";

import { motion } from "framer-motion";
import {
  staggerContainer,
  cardItem,
  viewportConfig,
} from "./animations";

/**
 * FOOTER COMPONENT
 * 
 * The footer is often overlooked, but premium brands
 * make it beautiful. This footer:
 * 1. Repeats brand colors (consistency)
 * 2. Animates content in (engagement)
 * 3. Provides all contact info (utility)
 * 4. Feels intentional and designed (premium)
 * 
 * Ambient Glow:
 * - Gradient overlay: orange/amber glow from bottom
 * - Creates warm, expensive feeling
 * - Ties back to fire/grill theme
 */

export const Footer = () => {
  return (
    <footer className="relative bg-primary text-primary-foreground py-16 mt-20 overflow-hidden">
      {/* 
        AMBIENT GLOW OVERLAY
        - Position: absolute
        - Gradient: radial (circle at bottom)
        - Color: cta with transparency
        - Effect: Warm glow from bottom
        - Z-index: 0 (behind content)
      */}
      <div className="absolute inset-0 bg-gradient-to-t from-cta/20 via-cta/10 to-transparent" />

      {/* 
        FOOTER CONTENT
        - Position: relative z-10 (above glow)
        - Grid: 3 columns on desktop, 1 on mobile
        - Gap: 12 = 48px spacing
        - Stagger animation: content fades in sequentially
      */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={viewportConfig}
        className="max-w-6xl mx-auto px-6 relative z-10 grid md:grid-cols-3 gap-12"
      >
        {/* 
          COLUMN 1: BRAND SECTION
          - Logo/name
          - Brief description
          - Communicates value prop
        */}
        <motion.div variants={cardItem}>
          <h2 className="text-3xl font-bold text-cta mb-4 font-heading">
            Yellowstone Lodge
          </h2>
          <p className="text-primary-foreground/80 leading-relaxed text-sm">
            Where warm hospitality meets authentic wood-fire flavor. Rest well,
            eat well, explore Yellowstone.
          </p>
        </motion.div>

        {/* 
          COLUMN 2: QUICK LINKS
          - Navigation links
          - Internal site navigation
          - Hover effects
        */}
        <motion.div variants={cardItem}>
          <h3 className="text-xl font-bold text-cta mb-4 font-heading">
            Quick Links
          </h3>
          <ul className="space-y-2 text-primary-foreground/80 text-sm">
            {["Book a Stay", "Menu", "Location", "Contact"].map((link) => (
              <li
                key={link}
                className="hover:text-cta transition duration-200 cursor-pointer"
              >
                {link}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* 
          COLUMN 3: CONTACT INFO
          - Phone number
          - Email
          - Address
          - Direct contact for users
        */}
        <motion.div variants={cardItem}>
          <h3 className="text-xl font-bold text-cta mb-4 font-heading">
            Contact Us
          </h3>
          <p className="text-primary-foreground/80 text-sm">
            📍 Gardiner, Montana
          </p>
          <p className="text-primary-foreground/80 text-sm">
            📞 +1 (406) 555-1234
          </p>
          <p className="text-primary-foreground/80 text-sm">
            📧 info@yellowstonelodge.com
          </p>
        </motion.div>
      </motion.div>

      {/* 
        COPYRIGHT / BOTTOM STRIP
        - Fades in last (after columns)
        - Smaller text, muted color
        - Legal/credit info
      */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center text-primary-foreground/60 mt-12 relative z-10 text-sm"
      >
        © {new Date().getFullYear()} Yellowstone Lodge. All Rights Reserved.
      </motion.div>
    </footer>
  );
};
