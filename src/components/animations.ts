
// File: src/components/animations.ts
// Framer Motion animation variants - reusable throughout the site

import { Variants } from "framer-motion";

/**
 * FADE-UP ANIMATION
 * Used for: Section entrances, card reveals
 * Effect: Text/elements fade in while sliding up 30px
 * Duration: 0.6s with ease-out
 */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

/**
 * FADE-UP WITH CUSTOM DELAY
 * Used for: Staggered headlines, subtext, button sequences
 * Purpose: Creates cascading animation effect
 * Example: fadeDelay(0.2) for headline, fadeDelay(0.35) for subtext
 */
export const fadeDelay = (delay: number): Variants => ({
  hidden: { opacity: 0, y: 25 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: "easeOut" },
  },
});

/**
 * STAGGER CONTAINER
 * Used for: Grid layouts, card collections
 * Purpose: Orchestrates staggered animation of child elements
 * The container doesn't animate itself, only coordinates children
 * staggerChildren: 0.15s = each child delays 150ms after previous
 * delayChildren: 0.1s = first child waits 100ms before starting
 */
export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

/**
 * CARD ITEM (Individual Card)
 * Used with: staggerContainer (parent must have staggerContainer variant)
 * Effect: Each card fades up individually, on a staggered timeline
 * Duration: 0.5s, ease-out
 * Example: Accommodations grid, Menu items, Testimonials
 */
export const cardItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

/**
 * SLIDE FROM LEFT
 * Used for: Two-column layouts, story sections
 * Effect: Content enters from left side, fading in
 * Duration: 0.7s, ease-out
 * Example: Text on left, image on right (text uses this)
 */
export const slideInFromLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

/**
 * SLIDE FROM RIGHT
 * Used for: Two-column layouts, story sections
 * Effect: Content enters from right side, fading in
 * Duration: 0.7s, ease-out
 * Example: Image on right (uses this)
 */
export const slideInFromRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

/**
 * SCALE UP
 * Used for: Button reveals, badge animations, zoom-in elements
 * Effect: Element grows from 95% to 100% while fading in
 * Creates "pop" effect, subtly more engaging than fade
 * Duration: 0.5s, ease-out
 */
export const scaleUp: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

/**
 * ZOOM IN
 * Used for: Price badges, highlight overlays
 * Effect: Larger scale growth (85% to 100%)
 * More pronounced than scaleUp, good for CTAs
 * Duration: 0.6s, ease-out
 */
export const zoomIn: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

/**
 * SECTION WRAPPER ANIMATION
 * Used for: Every major section (accommodations, menu, testimonials, etc.)
 * Triggers: When section scrolls into view (20% visible)
 * Purpose: Single-use, easy section fade
 * Usage: Wrap entire section content in this
 */
export const sectionFadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

/**
 * BUTTON HOVER MICRO-INTERACTION (CSS-based, not here, but reference)
 * Used for: All CTA buttons
 * Effect: Scale 105% + brighten on hover, 200ms transition
 * Apply via Tailwind: hover:scale-105 transition-transform duration-200
 */

/**
 * PRESET VIEWPORT CONFIG
 * Reusable configuration for scroll-triggered animations
 * once: true = animate only once, don't re-animate on scroll up
 * amount: 0.2 = trigger when 20% of element is visible
 * Used in: whileInView prop of motion components
 */
export const viewportConfig = {
  once: true,
  amount: 0.2 as const,
};

/**
 * PRESET VIEWPORT CONFIG - LARGE SECTIONS
 * For sections that are taller, trigger earlier (30% visible)
 * Used in: Large hero sections, full-viewport sections
 */
export const viewportConfigLarge = {
  once: true,
  amount: 0.3 as const,
};

/**
 * ANIMATION TIMING REFERENCE
 * These are the standard durations used throughout the site
 * Changing these will affect the entire site's feel
 */
export const timings = {
  fast: 0.3,      // Micro-interactions, hovers
  normal: 0.5,    // Card reveals, standard animations
  slow: 0.6,      // Headlines, important content
  verySlow: 0.8,  // Full page sections, cinematic moments
};

/**
 * EASING FUNCTIONS (Framer Motion built-ins)
 * easeOut: Fast start, slow end (default for most)
 * easeInOut: Smooth both ways (rarely used here)
 * circOut: Bouncy feeling (menu reveals)
 * For custom: Define in individual transition objects
 */
