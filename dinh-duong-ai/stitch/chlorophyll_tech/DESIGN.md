# Design System Documentation: Digital Vitality & Precision

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Living Laboratory."** 

This system rejects the clinical, static nature of traditional health apps in favor of an energetic, editorial-inspired interface that feels both scientifically advanced and organically approachable. By blending the high-tech precision of "Electric Green" with the soft, tactile depth of Vietnamese-inspired minimalism, we create a space that feels curated rather than automated.

To break the "template" look, we employ **Intentional Asymmetry**. Key data points (like calorie counts or nutrient ratios) should not always be centered; they should sit on the edges of floating glass containers, creating a sense of movement and "flow." Overlapping elements—such as a vibrant food ingredient image bleeding out of a rounded container—will provide a signature high-end feel that signals a premium digital experience.

---

## 2. Colors & Surface Philosophy

Our palette is anchored by a high-energy primary green, balanced by sophisticated, deep neutrals and luminous secondary tones.

### The Palette
- **Primary (`#006940`):** Used for core actions and brand identity. 
- **Primary Container (`#52f9a8`):** The "Electric" energy. Use this for high-impact surfaces and tonal backgrounds.
- **Surface (`#f9f6f5`):** A warm, off-white base that prevents the "tech" feel from becoming cold or sterile.
- **On-Surface (`#2f2f2e`):** Our deep charcoal for maximum readability and a premium editorial weight.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to define sections or cards. 
Structure must be achieved through:
1.  **Tonal Shifts:** Placing a `surface-container-low` (`#f3f0ef`) element against a `surface` (`#f9f6f5`) background.
2.  **Soft Shadows:** Defining edges through depth rather than lines.
3.  **Negative Space:** Utilizing the spacing scale (e.g., `spacing-10` or `12`) to create clear mental groupings.

### Glassmorphism & Signature Textures
To achieve the "High-Tech" vibe, utilize semi-transparent layers.
- **Floating Elements:** Use `surface-container-lowest` (`#ffffff`) at 70-80% opacity with a `20px` to `40px` backdrop-blur. 
- **Signature Gradients:** For Hero cards or CTAs, use a linear gradient from `primary` (`#006940`) to `primary-container` (`#52f9a8`) at a 135-degree angle. This adds a "visual soul" that flat colors cannot replicate.

---

## 3. Typography: The Editorial Tech Voice

We utilize a dual-font system to balance "High-Tech" with "Highly Readable."

- **Display & Headlines (Plus Jakarta Sans):** This is our "Personality" font. With its geometric shapes and wide apertures, it feels modern and tech-forward.
    - *Usage:* Use `display-lg` (3.5rem) for big numerical data (e.g., daily calorie totals) to make the numbers feel like art.
- **Body & Titles (Inter):** The "Workhorse." Inter provides exceptional legibility for nutritional data and long-form AI advice.
    - *Usage:* Use `body-md` (0.875rem) for all secondary information to maintain a clean, airy feel.

**Hierarchy Note:** Always pair a `headline-lg` in Plus Jakarta Sans with a `body-md` in Inter to create a clear visual distinction between brand "moments" and functional information.

---

## 4. Elevation & Depth: Tonal Layering

We do not use shadows to imply "dirt" or "heaviness"; we use them to imply **Atmosphere**.

- **The Layering Principle:** 
    - Level 0: `surface` (Base layer)
    - Level 1: `surface-container-low` (Subtle sectioning)
    - Level 2: `surface-container-lowest` (Interactive cards/Glass layers)
- **Ambient Shadows:** For floating elements, use the `on-surface` color at 4% opacity. Set the blur to `40px` and the Y-offset to `12px`. This creates a soft, natural lift that feels like the element is levitating on a cushion of light.
- **The "Ghost Border" Fallback:** If accessibility requires a border, use `outline-variant` (`#afadac`) at **15% opacity**. It should be felt, not seen.

---

## 5. Components & Signature Elements

### Buttons
- **Primary:** Rounded `full` (pill shape). Background: `primary`. Text: `on-primary`. 
- **Glass Secondary:** `surface-container-lowest` at 60% opacity with backdrop blur. Use for "Add Food" or secondary logging actions.
- **Padding:** Vertical `spacing-3`, Horizontal `spacing-6`.

### Cards (The "Floating Glass" Container)
- **Radius:** `md` (1.5rem / 24px).
- **Style:** Forbid dividers. Use `spacing-4` of internal padding. 
- **Visual Layout:** Use "Organic Brutalism"—place a high-quality ingredient photo slightly overlapping the card's top-right boundary.

### Nutrition Chips
- **Selection:** `primary-container` background with `on-primary-container` text.
- **Default:** `surface-container-high` background. No border.

### AI Insight Inputs
- **Style:** Instead of a traditional box, use a "Bottom Sheet" style or a large, soft-edged `surface-container-lowest` field that expands.
- **Error State:** Use `error-container` (`#fb5151`) as a soft background glow behind the field, rather than just red text.

---

## 6. Do’s and Don’ts

### Do
- **Do** use `spacing-16` (5.5rem) and `spacing-24` (8.5rem) to create massive "breathing room" between major sections.
- **Do** style the "Rice bowl + Green leaf" logo with a single-stroke, ultra-minimalist vector path in `primary`.
- **Do** use the `primary-fixed` token for elements that must remain vibrant even in dark mode transitions.

### Don't
- **Don't** use 100% black. Always use `on-surface` (#2f2f2e) to keep the "Editorial" softness.
- **Don't** use sharp corners. Everything—including progress bars and input fields—must use at least `sm` (0.5rem) to `md` (1.5rem) radius.
- **Don't** use standard list dividers. If you need to separate items, use a `0.5rem` vertical gap or a slight background shift.

### Accessibility Note
While we lean into Glassmorphism and soft grays, ensure that all text on `primary` or `surface` maintains a contrast ratio of at least 4.5:1. Use the `on-primary-fixed` (`#004529`) for text over light green surfaces to ensure maximum legibility for the Vietnamese alphabet's diacritics.