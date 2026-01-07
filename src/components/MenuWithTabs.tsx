
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    staggerContainer,
    cardItem,
    viewportConfig,
} from "./animations";

/**
 * MENU WITH TABS COMPONENT
 * 
 * This component introduces several new patterns:
 * 1. Tab switching (user selects category)
 * 2. AnimatePresence (exit animations when switching)
 * 3. Dynamic content loading
 * 4. State management (active category)
 * 
 * User Flow:
 * 1. User sees tab bar (Appetizers, Grills, Burgers, Desserts)
 * 2. User clicks tab
 * 3. Current menu items fade out
 * 4. New items fade in and stagger
 * 5. Feels responsive and professional
 */

interface MenuItem {
    name: string;
    desc: string;
    price: string;
    image: string;
}

// All menu items organized by category
const menuData: Record<string, MenuItem[]> = {
    "Appetizers": [
        {
            name: "Crispy Onion Rings",
            desc: "Golden fried, served with spicy ranch dip",
            price: "$9",
            image:
                "https://images.unsplash.com/photo-1585238341710-4b4e6faaf3ad?w=400&h=300&fit=crop",
        },
        {
            name: "Buffalo Wings",
            desc: "Tossed in smoky buffalo sauce with blue-cheese dip",
            price: "$14",
            image:
                "https://images.unsplash.com/photo-1608297994505-cd4628902046?w=400&h=300&fit=crop",
        },
    ],
    "Grills": [
        {
            name: "Smoked Angus Ribeye",
            desc: "Oak-smoked for 6 hours, garlic butter finish",
            price: "$28",
            image:
                "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400&h=300&fit=crop",
        },
        {
            name: "Grilled Salmon Plate",
            desc: "Fresh-caught, lemon herb glaze with roasted veggies",
            price: "$22",
            image:
                "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
        },
    ],
    "Burgers": [
        {
            name: "BBQ Pulled Pork Burger",
            desc: "House-made BBQ sauce, coleslaw, brioche bun",
            price: "$18",
            image:
                "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
        },
        {
            name: "Classic Beef Burger",
            desc: "Grass-fed beef, sharp cheddar, lettuce, tomato",
            price: "$16",
            image:
                "https://images.unsplash.com/photo-1550547990-25967503f213?w=400&h=300&fit=crop",
        },
    ],
    "Desserts": [
        {
            name: "Apple Pie Slice",
            desc: "Warm cinnamon apple pie with vanilla ice cream",
            price: "$10",
            image:
                "https://images.unsplash.com/photo-1577303921033-19bf6e3ffd0a?w=400&h=300&fit=crop",
        },
        {
            name: "Molten Lava Cake",
            desc: "Rich chocolate center, served warm with berries",
            price: "$12",
            image:
                "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop",
        },
    ],
};

export const MenuWithTabs = () => {
    const categories = Object.keys(menuData);
    const [active, setActive] = useState("Grills"); // Default to Grills tab

    return (
        <section id="menu-section" className="py-20 bg-background">
            <div className="max-w-6xl mx-auto px-6">

                {/* SECTION TITLE */}
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewportConfig}
                    className="text-section text-center font-heading mb-12 text-foreground"
                >
                    Our Menu
                </motion.h2>

                {/* 
          TAB NAVIGATION
          - Flex layout: justify-center (centered)
          - Gap: 6 = 24px between tabs
          - Flex-wrap: wrap = wrap to next line on mobile
          - Each tab is a button with click handler
          
          Tab Logic:
          - active state tracks current category
          - onClick={() => setActive(cat)} changes category
          - Conditional styling: different colors for active vs inactive
          - Smooth color transition (transition-all duration-300)
        */}
                <div className="flex justify-center gap-6 mb-12 flex-wrap">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActive(cat)}
                            className={`text-lg font-bold transition-all duration-300 pb-2 border-b-2 ${active === cat
                                    ? "text-cta border-cta"
                                    : "text-foreground/60 border-transparent hover:text-foreground"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* 
          MENU ITEMS GRID WITH ANIMATION PRESENCE
          - AnimatePresence: Allows exit animations when switching tabs
          - key={active}: Changes key when active tab changes
          - exit={{ opacity: 0 }}: Fade out old menu before new one appears
          - Grid: md:grid-cols-2 = 2 columns on desktop, 1 on mobile
          - Each item uses cardItem variant (staggered entrance)
          
          Why AnimatePresence?
          - Without it: old menu disappears instantly
          - With it: old menu fades out while new menu fades in
          - Creates smooth visual transition
          - Professional feel, not janky
        */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={active}
                        variants={staggerContainer}
                        initial="hidden"
                        animate="show"
                        exit={{ opacity: 0 }}
                        className="grid md:grid-cols-2 gap-8"
                    >
                        {menuData[active].map((item) => (
                            <motion.div
                                key={item.name}
                                variants={cardItem}
                                className="bg-card shadow-card rounded-xl overflow-hidden hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 group"
                            >
                                {/* Image Container with Price Badge */}
                                <div className="relative h-56 overflow-hidden bg-muted">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        loading="lazy"
                                    />

                                    {/* 
                    PRICE BADGE
                    - Position: absolute (overlays image)
                    - Top-right corner: top-3 right-3
                    - Background: cta (fire orange #C85A2D)
                    - Text: cta-foreground (cream #F5F1E8)
                    - Animation: zoomIn (scale 85% to 100%)
                    - Delay: 0.1s (appears after item enters)
                    
                    Why overlay?
                    - Saves space (no separate price row)
                    - Draws attention (bright color)
                    - Professional restaurant style
                    - Price is immediately visible
                  */}
                                    <motion.span
                                        initial={{ opacity: 0, scale: 0.85 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.4, delay: 0.1 }}
                                        className="absolute top-3 right-3 bg-cta text-cta-foreground px-4 py-1 rounded-full font-bold text-sm shadow-lg"
                                    >
                                        {item.price}
                                    </motion.span>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <h3 className="font-heading text-card-title text-foreground mb-2">
                                        {item.name}
                                    </h3>
                                    <p className="text-body text-foreground/70">
                                        {item.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
};
