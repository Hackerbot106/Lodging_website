
import { motion } from "framer-motion";
import {
  staggerContainer,
  cardItem,
  viewportConfig,
} from "./animations";

/**
 * ACCOMMODATION CARDS COMPONENT
 * 
 * Psychology: Users browse this section to see room options.
 * Each room should feel like a separate "choice", animated in sequence.
 * This stagger effect trains the eye to scan down (good UX).
 * 
 * Grid Layout:
 * - Mobile: 1 column (full width cards)
 * - Tablet: 2 columns
 * - Desktop: 3 columns (md:grid-cols-3)
 * 
 * Card Structure:
 * 1. Image (with hover zoom)
 * 2. Content (title, description, price)
 * 3. CTA button (always visible)
 */

interface Room {
  title: string;
  description: string;
  price: string;
  image: string;
  id?: number;
}

// Sample room data - replace with your actual data
const rooms: Room[] = [
  {
    id: 1,
    title: "Cozy Cabin",
    description: "Perfect for couples seeking intimate warmth and mountain views",
    price: "$180/night",
    image:
      "https://images.unsplash.com/photo-1570129477492-45927003d148?w=400&h=300&fit=crop",
  },
  {
    id: 2,
    title: "Lodge Suite",
    description: "Spacious comfort with premium amenities and rustic elegance",
    price: "$220/night",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop",
  },
  {
    id: 3,
    title: "Family Bunkhouse",
    description: "Ideal for families and group travels with multiple bedrooms",
    price: "$280/night",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop",
  },
];

export const AccommodationsSection = () => {
  return (
    <section className="py-20 bg-background">
      {/* 
        CONTAINER
        - Padding: py-20 = 80px top/bottom
        - Background: background = cream (#F5F1E8)
        - Max width: 6xl = 64rem
        - Center horizontally: mx-auto
        - Horizontal padding: px-6 = responsive margins
      */}
      <div className="max-w-6xl mx-auto px-6">

        {/* 
          SECTION TITLE
          - Animation: Fade up on scroll
          - Initial: opacity 0, y 20px
          - Final: opacity 1, y 0
          - Trigger: When scrolled into view (once: true)
          - No stagger needed for single element
        */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
          transition={{ duration: 0.7 }}
          className="text-section text-center font-heading mb-16 text-foreground"
        >
          Our Accommodations
        </motion.h2>

        {/* 
          CARDS GRID CONTAINER
          - variants: staggerContainer (orchestrates children timing)
          - initial: "hidden" (all cards start hidden)
          - whileInView: "show" (animate all when section visible)
          - viewport: once: true = animate only once
          - Grid: md:grid-cols-3 = 3 columns on desktop
          - Gap: 8 = 32px spacing between cards
          
          Animation Breakdown:
          - Container triggers when 20% visible (viewportConfig.amount)
          - First child (card 1): stagger delay 0.1s + 0.15s = 0.1s start
          - Second child (card 2): 0.1s + 0.15s*2 = 0.25s start
          - Third child (card 3): 0.1s + 0.15s*3 = 0.4s start
          - Total: Cards cascade in over ~1 second
          - Each card duration: 0.5s
          - Complete animation: ~1.5s total
        */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="show"
          viewport={viewportConfig}
          className="grid md:grid-cols-3 gap-8"
        >
          {rooms.map((room) => (
            <motion.div
              key={room.id}
              variants={cardItem}
              className="bg-card rounded-xl shadow-card hover:shadow-card-hover overflow-hidden group transition-all duration-300 hover:-translate-y-2 cursor-pointer"
            >
              {/* 
                IMAGE CONTAINER
                - Position: relative (for absolute overlays)
                - Height: h-56 = 224px
                - Overflow: hidden (clip image at container edge)
                - group: used with group-hover for image zoom effect
                
                Why "group"?
                - Parent <div> has group class
                - Child <img> has group-hover:scale-110
                - When parent is hovered, image zooms
                - Creates professional hover state
              */}
              <div className="relative h-56 overflow-hidden bg-muted">
                <motion.img
                  src={room.image}
                  alt={room.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
              </div>

              {/* 
                CARD CONTENT
                - Padding: p-6 = 24px all sides
                - Space-y-3: 12px vertical spacing between elements
                - Text colors use foreground (charcoal #2C2C2C)
                - Secondary text: foreground/70 = 70% opacity (muted)
              */}
              <div className="p-6 space-y-3">
                {/* Room Title */}
                <h3 className="font-heading text-card-title text-foreground">
                  {room.title}
                </h3>

                {/* Room Description */}
                <p className="text-body text-foreground/70">
                  {room.description}
                </p>

                {/* Price Badge */}
                <p className="text-price text-cta font-bold">
                  {room.price}
                </p>

                {/* CTA Button */}
                <button className="w-full mt-4 px-4 py-3 bg-cta hover:bg-cta-hover text-cta-foreground rounded-lg font-bold transition-all duration-300 hover:scale-105 hover:shadow-button text-sm uppercase tracking-wider">
                  Book Now
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
