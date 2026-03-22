# Design System Document

## 1. Overview & Creative North Star: "The Living Journal"

This design system rejects the clinical, data-heavy aesthetics of traditional nutrition apps in favor of **"The Living Journal."** Our Creative North Star treats the digital interface as a high-end, tactile editorial experience—one that feels like a premium morning magazine or a high-quality linen notebook.

To move beyond the "template" look, we utilize **intentional asymmetry** and **tonal layering**. We avoid rigid, boxed-in grids. Instead, elements should feel organic, using expansive white space (the "breath") and overlapping components to create a sense of depth and flow. The goal is a "vibe" that feels supportive and relaxed, where the UI disappears to let the user’s personal wellness journey take center stage.

---

## 2. Color & Atmosphere

The palette is a sophisticated blend of grounded earthiness (`primary`: #456743) and optimistic warmth (`secondary`: #8f4f14).

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders for sectioning or containment. 
Boundaries must be defined exclusively through:
*   **Background Color Shifts:** Placing a `surface-container-low` component on a `surface` background.
*   **Tonal Transitions:** Using subtle shifts between `surface-container` tiers to denote hierarchy.

### Surface Hierarchy & Nesting
Treat the UI as a physical stack of fine paper. 
*   **Base:** `surface` (#fef9f2) or `surface-bright`.
*   **Sectioning:** Use `surface-container-low` (#f8f3eb) for large content areas.
*   **Prominence:** Use `surface-container-highest` (#e7e2d7) for interactive elements that need to pop against the background.
*   **Nesting:** An inner card should use `surface-container-lowest` (#ffffff) when sitting inside a `surface-container` area to create a "natural lift."

### The "Glass & Gradient" Rule
To elevate the "vibe" aesthetic, use Glassmorphism for floating navigation or overlay modals. 
*   Apply `surface` at 70% opacity with a `20px` backdrop-blur. 
*   **Signature Textures:** For primary CTAs, use a subtle linear gradient from `primary_dim` to `primary` (top-left to bottom-right) to add "soul" and prevent the UI from feeling flat and digital.

---

## 3. Typography: Editorial Modernism

We pair the geometric clarity of **Plus Jakarta Sans** with the approachable, rhythmic nature of **Manrope**.

*   **Display & Headlines (Plus Jakarta Sans):** Used for large "moments"—daily greetings, caloric overviews, or recipe titles. The `display-lg` (3.5rem) should be used with tight letter-spacing to create an authoritative, editorial feel.
*   **Titles & Body (Manrope):** Used for all functional reading. `body-lg` (1rem) provides a clean, breathable reading experience. 
*   **Hierarchy as Brand:** Use extreme scale contrast. A `display-md` headline sitting next to a `label-md` timestamp creates a high-end "boutique" look that standard apps avoid.

---

## 4. Elevation & Depth: Tonal Layering

Traditional shadows and borders are replaced by light and texture.

*   **The Layering Principle:** Depth is achieved by stacking. A "Floating Action Button" shouldn't just have a shadow; it should be a `surface-container-lowest` element sitting on a `surface-dim` backdrop.
*   **Ambient Shadows:** If a floating effect is required (e.g., a meal-logging modal), use a shadow with a `40px` blur and `6%` opacity. The shadow color must be a tinted version of `on-surface` (#34322b), never pure black.
*   **The "Ghost Border" Fallback:** If accessibility requires a stroke (e.g., input fields), use `outline-variant` (#b6b2a7) at **15% opacity**. 100% opaque borders are strictly forbidden.

---

## 5. Components

### Buttons
*   **Primary:** High-pill shape (`rounded-full`). Background: `primary`. Text: `on-primary`. Apply a subtle `0.5rem` inner glow for a "pressed silk" effect.
*   **Secondary:** `secondary-container`. No border. Softly rounded (`md`: 1.5rem).
*   **Tertiary:** No background. `primary` text with an underline that only appears on hover.

### Cards & Lists
*   **Forbid Dividers:** Do not use lines to separate list items. Use vertical spacing (Scale `4`: 1.4rem) or alternating background tints between `surface` and `surface-container-low`.
*   **Asymmetric Cards:** For recipe cards, use `rounded-xl` (3rem) on the top-left and bottom-right corners, with `rounded-md` (1.5rem) on the others to break the "standard box" feel.

### Input Fields
*   **Style:** Minimalist. No bottom line or box. Use a `surface-container-highest` background with a `rounded-sm` (0.5rem) corner.
*   **States:** On focus, transition the background color to `primary-container` rather than adding a heavy stroke.

### Specialized Components
*   **The "Vibe" Progress Ring:** Instead of a thin line, use a thick, soft-edged stroke in `tertiary` with a `primary-container` track to track nutrition goals.
*   **Glass Floating Nav:** A bottom navigation bar using `surface-container-lowest` at 80% opacity with a heavy backdrop blur, floating `2rem` from the screen bottom.

---

## 6. Do's and Don'ts

### Do
*   **Do** use white space as a structural element. If in doubt, increase the spacing by one level on the scale.
*   **Do** use `primary_fixed_dim` for "soft" interactive states like hover or active toggle backgrounds.
*   **Do** lean into the "Warm Cream" (`background`: #fef9f2). It should be the dominant color of the experience.

### Don't
*   **Don't** use 90-degree sharp corners. Everything must feel "held" and soft (minimum `rounded-sm`).
*   **Don't** use pure black (#000000) for text. Always use `on-surface` (#34322b) to maintain the "relaxed" contrast.
*   **Don't** use standard "Error Red." Use our `error` (#aa371c) which is an earthy, sunset terracotta that fits the vibe.