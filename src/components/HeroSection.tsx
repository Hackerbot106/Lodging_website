
import { motion } from "framer-motion";
import { fadeDelay, staggerContainer } from "./animations";

/**
 * HERO SECTION COMPONENT
 * 
 * This is the most important section of the website.
 * It needs to:
 * 1. Grab attention immediately
 * 2. Communicate value proposition in 3 seconds
 * 3. Guide users toward CTAs with animation hierarchy
 * 4. Feel cinematic and expensive
 * 
 * Structure:
 * - Background image (with zoom animation)
 * - Overlay gradient (for text readability)
 * - Content (h1, p, buttons) with staggered entrance
 */

export const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center text-center overflow-hidden pt-16">
      {/* 
        BACKGROUND IMAGE CONTAINER
        - Position: absolute, full viewport
        - Content: Your lodge/Yellowstone image
        - Animation: Slow zoom from 1.0 to 1.08 over 12 seconds
        - Effect: Cinematic "push in" as user loads page
      */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&h=1080&fit=crop")', // Replace with your hero image
          backgroundPosition: "center",
        }}
        initial={{ scale: 1 }}
        animate={{ scale: 1.08 }}
        transition={{
          duration: 12,
          ease: "easeOut",
        }}
      />

      {/* 
        CINEMATIC OVERLAY GRADIENT
        This gradient is CRITICAL for text readability.
        
        Gradient breakdown (top to bottom):
        - 0%: black/20 (transparent at top - image shows)
        - 40%: black/40 (medium - text starts here)
        - 100%: black/70 (dark at bottom - buttons grounded)
        
        Why this gradient?
        - Top transparent: Logo/nav visible above
        - Middle readable: Text is legible
        - Bottom dark: CTA buttons have strong contrast
        - Creates "depth" and cinematic feel
      */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/70" />

      {/* 
        HERO CONTENT
        - Position: relative, above overlay
        - Z-index: 10 (above overlay which is default z-0)
        - Center aligned text
        - Max width: 3xl (48rem) for readability
        - Animation: staggerContainer orchestrates children timing
      */}
      <motion.div
        className="relative z-10 max-w-3xl px-6 space-y-6"
        initial="hidden"
        animate="show"
        variants={staggerContainer}
      >
        {/* 
          MAIN HEADLINE (H1)
          - Font: Playfair Display (serif, premium, bold)
          - Size: "hero" = clamp(2rem, 8vw, 3.5rem)
          - Responsive: Grows with viewport width
          - Color: White (#F5F1E8 from design system)
          - Shadow: Drop shadow for readability over image
          - Animation: fadeDelay(0.2) = fade up, starts at 0.2s
          - Duration: 0.6s total
          - Timeline: Appears first, grabs attention
        */}
        <motion.h1
          variants={fadeDelay(0.2)}
          className="font-heading text-hero text-white drop-shadow-lg leading-tight"
        >
          Your Yellowstone Base for Great Food & Restful Nights
        </motion.h1>

        {/* 
          SUBHEADING (P)
          - Font: Lora (serif, warm, professional)
          - Size: "body-lg" = clamp(1rem, 2vw, 1.125rem)
          - Color: Amber-100 (#D4A574 warm accent)
          - Shadow: Drop shadow for readability
          - Animation: fadeDelay(0.35) = starts 0.35s after page load
          - Duration: 0.6s
          - Timeline: Appears after headline (creates visual flow)
          - Max width: 2xl for readability (not too wide)
          - Spacing: mt = margin top (auto-handled by space-y-6 parent)
        */}
        <motion.p
          variants={fadeDelay(0.35)}
          className="text-body-lg text-amber-100 max-w-2xl mx-auto leading-relaxed"
        >
          Luxury meets authenticity. Just 15 minutes from Yellowstone North
          Entrance.
        </motion.p>

        {/* 
          CTA BUTTON CONTAINER
          - Flex layout: row on desktop, column on mobile
          - Gap: 16px spacing between buttons
          - Animation: fadeDelay(0.5) = scale + fade, starts 0.5s after load
          - Timeline: Buttons appear last (hierarchy: title → subtext → buttons)
          
          Why stagger buttons?
          - Headline grabs attention first
          - Subtext explains value
          - Buttons close the deal (last thing user reads)
          - User's eye naturally follows this flow
        */}
        <motion.div
          variants={fadeDelay(0.5)}
          className="flex flex-col sm:flex-row gap-4 justify-center pt-6"
        >
          {/* 
            PRIMARY CTA BUTTON - "BOOK A STAY"
            This is the PRIMARY call-to-action.
            
            Design Rules:
            - Solid background (-- --cta = #C85A2D fire orange)
            - Larger padding (px-8 py-4 = generous button)
            - Strong shadow: shadow-button (defined in CSS)
            - UPPERCASE text (makes it look important)
            - Bold font (font-bold = 700 weight)
            - Font size: lg = 18px base
            - Text letter-spacing: wide (0.5px)
            
            Hover Effects:
            - Background darkens: hover:bg-cta-hover (#B5492A)
            - Shadow expands: hover:shadow-button-hover
            - Scale grows: hover:scale-105 (105% size)
            - All animate smoothly: transition-all duration-300
            
            Why this design?
            - Solid fill = "click me" signal
            - Uppercase = importance
            - Shadow = depth, makes button "pop"
            - Dark orange = matches brand
            - Hover lift = responsive feedback
          */}
          <button className="px-8 py-4 bg-cta hover:bg-cta-hover text-cta-foreground rounded-lg font-bold text-lg shadow-button hover:shadow-button-hover transition-all duration-300 hover:scale-105 uppercase tracking-wider">
            Book a Stay
          </button>

          {/* 
            SECONDARY CTA BUTTON - "VIEW MENU"
            This is SECONDARY (less important).
            
            Design Rules:
            - Outline/ghost style: border-2 border-white
            - Transparent background: bg-transparent
            - White text: text-white
            - Same padding as primary (visual weight)
            - Same font treatment (bold, uppercase)
            
            Hover Effects:
            - Background tints: hover:bg-white/20 (slight overlay)
            - Creates differentiation from primary
            - Subtle, not as aggressive
            
            Why outline?
            - Instantly looks "secondary"
            - Users see this as alternative, not main action
            - White border on white text = understated elegance
            - Hover effect feels premium (subtle tint)
            
            CTA HIERARCHY EXPLAINED:
            Primary button: Solid, shadow, bold
            Secondary button: Outline, subtle, thin
            This is how users instantly know what to prioritize.
            Without this, both buttons look equal (confusing).
          */}
          <button className="px-8 py-4 border-2 border-white text-white hover:bg-white/20 rounded-lg font-bold text-lg transition-all duration-300 uppercase tracking-wider">
            View Menu
          </button>
        </motion.div>
      </motion.div>

      {/* 
        SCROLL INDICATOR (Optional - uncomment to add)
        Shows users there's more content below
        Animates up/down infinitely
      */}
      {/* <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white text-sm"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        ↓ Scroll to explore ↓
      </motion.div> */}
    </section>
  );
};
