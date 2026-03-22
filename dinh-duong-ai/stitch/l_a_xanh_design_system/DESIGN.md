# Design System Document: The Editorial Harvest

## 1. Overview & Creative North Star
This design system is built to transform a health utility into a premium lifestyle companion. Moving away from the generic "dashboard" aesthetic, our Creative North Star is **"The Editorial Harvest."** 

This concept treats user data like a high-end culinary magazine—clean, spacious, and sophisticated. We break the "template" feel through intentional asymmetry: large display typography juxtaposed with tight, functional labels, and UI elements that overlap naturally to create a sense of organic depth. We prioritize the Vietnamese user's connection to health and tradition by using a color palette that feels like fresh produce and fertile soil, presented with modern, digital precision.

---

## 2. Colors: Tonal Depth over Structural Lines
Our palette is rooted in the vitality of Vietnamese agriculture—vibrant greens and soft, misty neutrals.

### The "No-Line" Rule
To achieve a premium, high-end feel, **this design system prohibits 1px solid borders for sectioning.** Traditional lines create visual "noise" that traps the eye. Instead, define boundaries through background color shifts.
- **Primary Sectioning:** Use `surface_container_low` (#f2f4f3) sections against a `surface` (#f8faf9) background.
- **Signature Gradients:** For primary CTAs and hero headers, use a subtle linear gradient from `primary` (#00694c) to `primary_container` (#008560) at a 135-degree angle to add "soul" and dimension.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. Use the following hierarchy to define importance:
1.  **Level 0 (Base):** `surface` (#f8faf9) – The canvas.
2.  **Level 1 (Subtle Inset):** `surface_container_low` (#f2f4f3) – Large content blocks or list backgrounds.
3.  **Level 2 (The Interactive Card):** `surface_container_lowest` (#ffffff) – This is your primary card color, creating a "lifted" effect against the Level 1 background.
4.  **Level 3 (The Accent):** `primary_fixed` (#86f8c9) – High-emphasis highlights.

### Glass & Texture
For floating elements (like a Bottom Navigation Bar or sticky Header), use **Glassmorphism**. Apply `surface_container_lowest` at 80% opacity with a 24px backdrop blur. This ensures the vibrant greens of the content "bleed through," making the app feel alive and integrated.

---

## 3. Typography: The Editorial Voice
We utilize **Be Vietnam Pro** to celebrate local typography with international standards.

- **Display Scale (`display-lg` to `display-sm`):** Use these for daily nutrition summaries or high-impact health scores. They should feel authoritative and celebratory.
- **Headline & Title:** These are the "editorial" anchors. Use `headline-md` for section titles with generous top-padding (Spacing 10) to create a "gallery" feel.
- **Body & Labels:** Keep these functional. `body-md` is our workhorse for nutritional data, while `label-md` is used for metadata (e.g., "Grams," "Calories").

**The Brand Identity through Type:** By setting titles in a heavier weight (600) and body text in 400 with a slightly increased line-height (1.6), we convey a sense of calm expertise.

---

## 4. Elevation & Depth: Tonal Layering
Traditional shadows are often too heavy. This design system uses **Ambient Layering**.

- **The Layering Principle:** Depth is achieved by stacking. A `surface_container_lowest` card sitting on a `surface_container_low` background creates a natural, soft lift without a single pixel of shadow.
- **Ambient Shadows:** When a card *must* float (e.g., a modal or a primary action card), use a tinted shadow:
  - `box-shadow: 0 12px 32px -4px rgba(15, 110, 86, 0.08);`
  - *Note: The shadow is tinted with our Dark Green (#0F6E56) rather than grey to maintain color harmony.*
- **The Ghost Border Fallback:** If a border is required for accessibility, use a "Ghost Border": `outline_variant` (#bccac1) at 20% opacity. Never use 100% opaque borders.

---

## 5. Components

### Cards & Containers
- **Style:** 16px border-radius (`xl`). 
- **Rule:** Absolutely no divider lines inside cards. Use Spacing 4 (1rem) between content chunks or a `surface_variant` (#e1e3e2) background for a sub-section within the card.
- **Application:** Use cards for food logs, macro breakdowns, and AI suggestions.

### Buttons
- **Primary:** 10px border-radius. Background is the Signature Gradient (Primary to Primary Container). Text is `on_primary` (#ffffff) in `title-sm` (600 weight).
- **Secondary:** 10px border-radius. `secondary_container` (#a0f3d4) background with `on_secondary_container` (#167159) text.
- **Tertiary:** No background. `primary` (#00694c) text with a subtle underline or icon.

### Input Fields
- **Base:** `surface_container_highest` (#e1e3e2) background with a 10px radius.
- **Focus:** 2px solid focus ring using `#1D9E75`.
- **Placeholder:** `outline` (#6d7a73) at 60% opacity.

### Nutritional Chips
- **Selection Chips:** Use `secondary_fixed` (#a0f3d4) for "Selected" and `surface_container_high` (#e6e9e8) for "Unselected." This creates a tactile, toggle-like feel for dietary preferences (e.g., "No Cilantro," "Low Carb").

### AI Progress Indicator (Signature Component)
- Instead of a standard bar, use a series of overlapping organic leaf shapes that fill with the `primary` color as the user approaches their daily goal.

---

## 6. Do’s and Don'ts

### Do:
- **Use White Space as a Luxury:** Give elements room to breathe. High-end design is defined by what you *don't* crowd.
- **Vary Tonal Backgrounds:** Transition from `surface` to `surface_container_low` to indicate a shift from global navigation to specific content.
- **Use "Rice Bowl" Geometry:** Soft, circular curves should guide the eye. Avoid harsh 90-degree corners.

### Don’t:
- **Don't use 1px dividers:** If you think you need a line, use 16px of vertical space or a 2% background color shift instead.
- **Don't use pure black:** Use `on_surface` (#191c1c) for all primary text to maintain a sophisticated, soft-contrast look.
- **Don't overcrowd cards:** One card should represent one clear thought or action. If it has too much data, break it into a "nested" surface.