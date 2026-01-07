
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

/**
 * NAVIGATION COMPONENT
 * 
 * This is the FIRST thing users see.
 * It must:
 * 1. Communicate brand (logo/name)
 * 2. Guide navigation (links to sections)
 * 3. Drive conversions (CTA button prominent)
 * 4. Feel premium (smooth scroll detection, subtle effects)
 * 
 * Scroll Detection:
 * - At page load: transparent, tall (py-6)
 * - After 50px scroll: white/blur, shorter (py-3)
 * - Smooth transition (300ms)
 * 
 * This is a common pattern on luxury brand websites.
 * Makes nav feel responsive and modern.
 */

export const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  // Scroll listener: update scrolled state as user scrolls
  useEffect(() => {
    const handleScroll = () => {
      // If user scrolled more than 50px, set scrolled=true
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      // Entrance animation: nav slides down from top on page load
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      // Styles change based on scroll state
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 ${scrolled
          ? // After 50px scroll: white background, blur, shadow
          "py-3 bg-background/90 backdrop-blur-md shadow-lg"
          : // At top: transparent
          "py-6 bg-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* 
          LOGO / BRAND NAME
          - Font: heading (Playfair Display)
          - Size: 2xl = 24px
          - Color: cta (fire orange #C85A2D)
          - Weight: bold
          
          This color stands out (draws attention to brand).
        */}
        <h1 className="text-2xl font-bold text-cta font-heading">
          Yellowstone Lodge
        </h1>

        {/* 
          NAVIGATION LINKS
          - Desktop only: hidden md:flex (hide on mobile, show on tablet+)
          - Gap: 8 = 32px spacing
          - Links: body font, medium weight, charcoal color
          - Hover: color changes to cta (fire orange)
          - Transition: smooth 200ms color change
          
          Underline Animation:
          - Uses ::after pseudo-element
          - Starts at width: 0
          - On hover: grows to full width
          - Creates premium link style
          - Timing: 300ms ease-out
        */}
        <div className="hidden md:flex items-center gap-8">
          {["Home", "Stay", "Menu", "Location"].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="relative text-foreground font-body font-medium hover:text-cta transition duration-200 group"
            >
              {link}
              {/* 
                Underline that appears on hover
                - Position: absolute below text
                - width: 0 by default
                - group-hover:w-full on parent hover
                - Creates smooth underline animation
                - Height: h-[2px] = 2px thick line
                - Background: cta color (orange)
              */}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-cta transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* 
          CTA BUTTON - "BOOK NOW"
          - Desktop only: hidden md:block
          - Background: cta (fire orange)
          - Hover: darker cta-hover
          - Padding: px-6 py-2 (generous but smaller than hero CTA)
          - Font: bold, body serif
          - Shadow: subtle button shadow
          - Rounded: lg (rounded corners)
          
          This button is always visible and calls attention.
          Users' eyes should find this easily.
        */}
        <button className="hidden md:block px-6 py-2 bg-cta hover:bg-cta-hover text-cta-foreground rounded-lg font-bold shadow-button transition-all duration-300 text-sm uppercase tracking-wider">
          Book Now
        </button>
      </div>
    </motion.nav>
  );
};
