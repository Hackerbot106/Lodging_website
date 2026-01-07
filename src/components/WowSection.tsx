
"use client";

import { motion, useScroll, useTransform } from "framer-motion";

/**
 * WOW SECTION COMPONENT
 * 
 * This is the "wow moment" — the section that makes your site memorable.
 * It's meant to:
 * 1. Break up the monotony (different from other sections)
 * 2. Tell a story visually (fire + flavor = rustic authenticity)
 * 3. Build emotional connection (premium experience)
 * 4. Guide users toward menu exploration
 * 
 * Design Psychology:
 * - Fire imagery: Passion, warmth, authenticity
 * - Large text: Confidence, importance
 * - Dark background: Cinematic, professional
 * - Glow effect: Premium, luxury
 * - Parallax: Depth, sophistication
 * 
 * Parallax Explanation:
 * - Background moves slower than scroll (creates depth illusion)
 * - y1 = useTransform(scrollYProgress, [0, 1], ["0%", "15%"])
 * - As user scrolls 0→100%, background moves 0→15%
 * - Slow drift = cinematic, expensive feeling
 */

export const WowSection = () => {
    // useScroll(): Returns scrollYProgress (0 to 1 as user scrolls entire page)
    const { scrollYProgress } = useScroll();

    // useTransform(): Maps scrollYProgress to background position
    // Input: [0, 1] (start to end of scroll)
    // Output: ["0%", "15%"] (background drifts up 15% of image height)
    const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

    return (
        <section className="relative h-[80vh] overflow-hidden flex items-center justify-center">
            {/* 
        PARALLAX BACKGROUND IMAGE
        - Position: absolute, covers entire section
        - Image: Fire/grill scene (yours should be real lodge photo)
        - style={{ y: y1 }}: Parallax effect (moves with scroll)
        - will-change: transform (hint browser to optimize)
        
        Parallax Effect:
        - Background moves 15% slower than page scroll
        - Creates depth (foreground moves faster, background slower)
        - Premium feel, seen on luxury brand websites
      */}
            <motion.div
                className="absolute inset-0 bg-cover bg-center will-change-transform"
                style={{
                    backgroundImage:
                        'url("https://images.unsplash.com/photo-1555939594-58d7cb561f1f?w=1920&h=1080&fit=crop")', // Replace with your fire/grill image
                    backgroundPosition: "center",
                    backgroundAttachment: "fixed",
                    y: y1,
                }}
            />

            {/* 
        DARK GRADIENT OVERLAY
        - Gradient: black/20 (top) → black/60 (middle) → black/80 (bottom)
        - Purpose: Text readability + cinematic darkness
        - Position: absolute (above image, below content)
        - Z-index: default (below z-10 content)
      */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/60 to-black/80" />

            {/* 
        WOW CONTENT
        - Position: relative (above layers)
        - Z-index: 10 (above overlay)
        - Text-center: centered
        - Space-y-6: vertical spacing between elements
        - Max-width: 3xl (readable text width)
        - Padding: px-6 (mobile safe)
        
        Animation:
        - Initial: hidden (opacity 0, y 40px below)
        - whileInView: show (opacity 1, y 0)
        - Trigger: 20% visible (viewportConfig)
        - Duration: 0.8s (slow entrance, cinematic)
      */}
            <motion.div
                className="relative z-10 text-center space-y-6 px-6 max-w-3xl"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.3 }}
            >
                {/* 
          MAIN HEADLINE
          - Font: heading (Playfair Display)
          - Size: 7xl (mobile) to 8xl (desktop)
          - Color: white
          - Animation: fire-text (defined in CSS)
          - Effect: Subtle glow/flicker (fire-like)
          - Font weight: bold (font-bold = 700)
          
          Fire Text Animation:
          - 3 second animation loop (infinite, alternates)
          - Text shadow glows and pulses
          - Makes text feel alive, energetic
          - CSS: @keyframes fireglow (in index.css)
        */}
                <h2 className="font-heading text-7xl md:text-8xl text-white fire-text font-bold drop-shadow-lg">
                    Fire • Flavor • Tradition
                </h2>

                {/* 
          SUBHEADING
          - Font: body (Lora serif)
          - Size: xl (mobile) to 2xl (desktop)
          - Color: amber-100 (warm, readable)
          - Leading: relaxed (1.8, extra line height)
          - Max-width: 3xl (not too wide)
          
          Animation: Inherits from parent motion.div
          - Fades in with parent
          - No additional delay needed
          - Same timeline as heading
        */}
                <p className="text-xl md:text-2xl text-amber-100 leading-relaxed max-w-3xl mx-auto">
                    Every dish is crafted over open flames with real wood smoke —
                    delivering authentic Yellowstone flavor in every bite.
                </p>

                {/* 
          CTA BUTTON
          - All previous button styles + hover effects
          - Animation: Fade in + slide up
          - Delay: 0.3s (appears after text)
          - Hover: scale 105%, shadow expands
          - Click: Navigate to menu section (href="#menu-section")
          
          Why delay?
          - Creates animation hierarchy
          - Text grabs attention first
          - Button closes the visual flow
          - Sequential animations feel intentional, not rushed
        */}
                <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className="px-10 py-4 bg-cta hover:bg-cta-hover text-cta-foreground rounded-lg font-bold text-lg shadow-button hover:shadow-button-hover transition-all duration-300 hover:scale-105 uppercase tracking-wider"
                    onClick={() => {
                        // Smooth scroll to menu section
                        const menuSection = document.getElementById("menu-section");
                        menuSection?.scrollIntoView({ behavior: "smooth" });
                    }}
                >
                    Explore Our Grill Menu →
                </motion.button>
            </motion.div>
        </section>
    );
};
