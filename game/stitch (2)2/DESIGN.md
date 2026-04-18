# Design System Documentation: The Kinetic Horizon

## 1. Overview & Creative North Star
This design system is built to transform high-stakes financial data into an immersive, high-end editorial experience. We are moving away from the "cluttered terminal" aesthetic of legacy trading platforms and toward a **Creative North Star: The Neon Pulse.**

The goal is to blend the precision of a fintech dashboard with the dopamine-driven engagement of premium gaming. We achieve this through **Organic Hierarchy**: breaking the rigid 12-column grid with intentional asymmetry, overlapping glass layers, and a typography scale that favors dramatic contrast over "safe" standard sizes. Every element should feel like it is floating in a pressurized, deep-space environment—luminous, focused, and expensive.

---

## 2. Color & Surface Philosophy
Our palette is rooted in the depth of `background` (#0a0e14), using neon accents as functional signals rather than just decoration.

### The "No-Line" Rule
Traditional 1px borders are strictly prohibited for sectioning. They create visual noise and "box in" the user. Instead, define boundaries through:
*   **Tonal Shifts:** Place a `surface_container_low` card on top of the base `background`.
*   **Luminous Depth:** Use a `surface_container_high` for active interactive regions.
*   **Negative Space:** Use the Spacing Scale to let elements breathe, allowing the eye to find the edge naturally.

### Surface Hierarchy & Nesting
Treat the UI as a physical stack of semi-transparent materials. 
1.  **Base Layer:** `surface` or `surface_dim` for the global canvas.
2.  **Mid Layer:** `surface_container` for secondary navigation or sidebars.
3.  **Hero Layer:** `surface_container_highest` for the primary trading terminal or active focus areas.

### The "Glass & Gradient" Rule
To achieve a "signature" look, all floating panels (modals, dropdowns, floating action bars) must utilize **Glassmorphism**. Apply a background of `surface_variant` at 60% opacity with a `24px` backdrop blur. 

Main CTAs must use a **Signature Texture**: a linear gradient moving from `primary` (#81ecff) to `primary_container` (#00e3fd) at a 135-degree angle. This provides a "soul" to the action that flat hex codes cannot replicate.

---

## 3. Typography
We use a dual-font system to balance technical authority with modern editorial flair.

*   **Display & Headlines (Space Grotesk):** This is our "Tech" voice. Use `display-lg` and `headline-md` for portfolio balances and market headers. The geometric construction conveys precision.
*   **Body & Labels (Manrope):** This is our "Guidance" voice. Use `body-md` for execution details and `label-sm` for micro-data. Manrope’s high legibility ensures that even at small sizes, the data remains professional and clear.

**The Power Move:** Use `display-lg` for primary financial figures, but pair it immediately with `label-md` in `on_surface_variant` for the description. High-contrast sizing is the hallmark of a custom, non-template design.

---

## 4. Elevation & Depth
In this system, depth is a function of light, not lines.

### Tonal Layering Principle
Hierarchy is achieved by "stacking" container tiers. For example, a `surface_container_lowest` card placed on a `surface_container_low` section creates a soft, natural "recessed" look.

### Ambient Shadows
When a component must "float" (e.g., a Trade Execution modal):
*   **Shadow Color:** Use a 10% opacity version of `primary` or `secondary` rather than black.
*   **Blur:** Use a high diffusion (30px–60px) and low opacity (8%) to mimic ambient neon light reflecting off a dark surface.

### The "Ghost Border" Fallback
If accessibility requirements demand a border, use a **Ghost Border**: 
*   **Token:** `outline_variant` (#44484f).
*   **Opacity:** Reduced to 15%. It should be felt, not seen.

---

## 5. Components

### Buttons
*   **Primary:** Gradient (`primary` to `primary_container`), `xl` (1.5rem) roundedness. Text is `on_primary_fixed` for maximum contrast.
*   **Secondary:** Glass-style. `surface_variant` with 40% opacity and a `primary` ghost border (10% opacity).
*   **Tertiary:** No background. Bold `primary` text with an underline that appears only on hover.

### Input Fields
*   **Base State:** `surface_container_highest` background, `none` border.
*   **Focus State:** A soft 1px glow using `primary` and a subtle inner shadow to imply depth.
*   **Error State:** Background shifts slightly toward `error_container` (#9f0519) with `error` text labels.

### Cards & Lists
*   **Rule:** Forbid divider lines. 
*   **Implementation:** Use `surface_container_low` for the card body. Within the card, use `surface_container_lowest` to differentiate the "footer" or "header" sections. 
*   **Rounding:** Use the `lg` (1rem) token for standard cards; use `xl` (1.5rem) for hero dashboard widgets.

### Specialized Fintech Components
*   **Profit/Loss Badges:** Use `tertiary_container` (Vibrant Green) for gains and `error_dim` for losses. These should be pills (`full` roundedness) with a subtle glow effect (`box-shadow: 0 0 12px tertiary`).
*   **The Terminal Blur:** For the trading chart area, use a backdrop blur on the price labels to ensure they remain legible over the moving "neon" lines of the graph.

---

## 6. Do’s and Don’ts

### Do
*   **Do** use extreme whitespace. If you think there's enough room, add 16px more.
*   **Do** use `secondary` (#dd8bfb) for "Educational" or "Pro" features to distinguish them from standard "Trading" (`primary`) actions.
*   **Do** animate transitions. Elements should "slide and fade" into place, mimicking the fluid nature of market data.

### Don’t
*   **Don’t** use pure white (#ffffff). Use `on_background` (#f1f3fc) to prevent eye strain in dark mode.
*   **Don’t** use 100% opaque borders. It breaks the "floating glass" illusion.
*   **Don’t** use standard "Drop Shadows." If the shadow doesn't have a hint of the accent color, it doesn't belong in this system.