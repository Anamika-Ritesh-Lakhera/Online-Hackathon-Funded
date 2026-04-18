# Design System Specification: High-End Fintech Editorial

## 1. Overview & Creative North Star: "The Ethereal Vault"
This design system is built upon the North Star of **"The Ethereal Vault."** It rejects the cluttered, data-heavy density of traditional banking in favor of a curated, AI-augmented experience. We are not just building a financial tool; we are designing a digital private office.

To break the "template" look, we utilize **intentional asymmetry**. Primary data points are often offset, and hero sections leverage overlapping glass layers that break the containment of the grid. By combining the precision of Stripe with the spatial intentionality of Notion, we create a feel that is both authoritative and futuristic.

---

## 2. Colors & Surface Philosophy
The palette is rooted in deep obsidian and oceanic tones, punctuated by "Neon Intelligence"—accents that guide the user's eye toward AI-driven insights.

### The "No-Line" Rule
**Prohibit 1px solid borders for sectioning.** Traditional lines create "visual friction" that makes an interface feel rigid and dated. Instead, define boundaries through:
*   **Tonal Shifts:** Placing a `surface_container_low` section against the `background`.
*   **Negative Space:** Using the spacing scale to let elements breathe.
*   **Glass Edges:** Using backdrop filters to define a container’s limit.

### Surface Hierarchy & Nesting
Treat the UI as a physical stack of semi-transparent materials. Use the `surface_container` tiers to create "nested depth":
*   **Base:** `surface` (#111318) for the main canvas.
*   **Sub-sections:** `surface_container_low` (#1a1c20) to group related content.
*   **Interactive Cards:** `surface_container_high` (#282a2e) to "lift" actionable items toward the user.

### The "Glass & Gradient" Rule
To achieve a premium "AI-powered" look, floating elements (modals, popovers, navigation) must use **Glassmorphism**.
*   **Recipe:** `surface_variant` at 40% opacity + `backdrop-blur: 24px`.
*   **Signature Textures:** Use a subtle gradient from `primary` (#b4c6f4) to `primary_container` (#0a1f44) for primary CTAs. This creates a "glow" effect rather than a flat, plastic look.

---

## 3. Typography: Editorial Authority
We pair **Manrope** (Display/Headlines) with **Inter** (UI/Body) to create a sophisticated, high-contrast hierarchy.

*   **Display (Manrope):** Set with tight letter-spacing (-0.02em) and bold weights. Use these for high-level financial totals or AI insights.
*   **Body (Inter):** Set with generous line-height (1.6) to ensure readability. 
*   **Labels (Inter):** Always uppercase with +0.05em tracking when using `label-sm` to maintain a "luxury watch" aesthetic.

The hierarchy is designed to be **Top-Heavy**: Use large `display-lg` headings to command attention, immediately followed by `body-md` for a stark, editorial contrast.

---

## 4. Elevation & Depth
In this system, elevation is a product of light and opacity, not just shadows.

### The Layering Principle
Achieve lift by "stacking" tones. Place a `surface_container_lowest` card on top of a `surface_container_low` section. This creates a natural, soft recession without the "muddy" look of heavy shadows.

### Ambient Shadows & Neon Glow
When an object must float (e.g., a "Send Money" button):
*   **Shadow:** Use a 32px-64px blur at 6% opacity. The shadow color must be a tinted version of `primary` (#b4c6f4), never pure black.
*   **Neon Accents:** Use the `tertiary` (#00dce5) or `secondary` (#dcb8ff) tokens as a "rim light" (1px inner glow) on buttons to signal AI-interactivity.

### The "Ghost Border" Fallback
If accessibility requires a border, use the **Ghost Border**: `outline_variant` at 15% opacity. This provides a "suggestion" of a boundary without interrupting the visual flow.

---

## 5. Components

### Glassmorphism Cards
*   **Background:** `surface_container` at 60% opacity.
*   **Blur:** 16px-24px.
*   **Radius:** `xl` (1.5rem / 24px) for outer cards; `lg` (1rem / 16px) for nested content.
*   **Constraint:** No dividers. Use 24px padding (`xl` spacing) to separate header from body.

### Glowing Buttons
*   **Primary:** Background gradient (`primary` to `secondary`). Text: `on_primary_fixed`. 
*   **Hover State:** Increase the `surface_tint` and add a 10px outer glow using the `primary` token at 30% opacity.
*   **Shape:** `full` (pill-shaped) for high-action items; `md` (0.75rem) for utility.

### Input Fields
*   **Base:** `surface_container_lowest`. 
*   **Active State:** The border doesn't just change color; the background shifts to `surface_bright` with a `tertiary` (#00dce5) bottom-accent bar (2px).
*   **Hint Text:** Use `on_surface_variant` for a muted, premium feel.

### AI Insight Chips
*   **Style:** `secondary_container` background with `on_secondary_container` text.
*   **Motion:** A subtle "shimmer" animation using a sliding gradient mask to indicate live AI processing.

---

## 6. Do’s and Don’ts

### Do:
*   **Do** use asymmetrical layouts. Let a graph bleed off the right edge of a card.
*   **Do** use `surface_bright` for tooltips to make them pop against the dark `background`.
*   **Do** use the `tertiary` neon accent sparingly—only for "AI-generated" or "Success" states.

### Don’t:
*   **Don’t** use pure white (#FFFFFF) for body text; use `on_surface` (#e2e2e8) to reduce eye strain and maintain the "Deep Blue" atmosphere.
*   **Don’t** use 1px solid dividers between list items. Use 8px of vertical whitespace or a 2% tonal shift.
*   **Don’t** use standard "drop shadows." If it doesn't look like light passing through glass, the shadow is too heavy.