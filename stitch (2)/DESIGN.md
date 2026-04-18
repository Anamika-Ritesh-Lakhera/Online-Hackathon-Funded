# Design System Specification: The Fluid Architect

## 1. Overview & Creative North Star
**Creative North Star: "The Digital Curator"**

In the world of student finance, trust is often synonymous with "stiff" or "institutional." This design system shatters that trope. We are moving away from the rigid, grid-locked "banking app" look and toward a **High-End Editorial** experience. 

The Digital Curator balances the authoritative weight of deep navy with the kinetic energy of electric teal. We achieve a premium feel through **intentional asymmetry**, high-contrast typography scales, and a "living" UI that feels like it’s breathing. By utilizing overlapping elements and generous white space, we create a sense of sophistication that respects the user's intelligence and their digital-native sensibilities.

---

## 2. Colors & Surface Philosophy

### The Palette
*   **Primary (Trust & Depth):** `primary` (#000666) and `primary_container` (#1a237e). These are our anchors.
*   **Secondary (Action & Energy):** `secondary` (#006b5c) and `secondary_fixed` (#68fadd). Use these to guide the eye toward "forward-motion" actions.
*   **Neutral (Foundation):** `surface` (#fbf8ff) and `on_surface` (#000767).

### The "No-Line" Rule
**Explicit Instruction:** Prohibit 1px solid borders for sectioning. Boundaries must be defined solely through background color shifts or tonal transitions.
*   Instead of a line to separate a header from a body, use `surface_container_low` against a `surface` background.
*   Lines are a sign of "template" thinking. True editorial design uses volume and tone to define space.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers—like stacked sheets of frosted glass.
*   **Level 0 (Base):** `surface`
*   **Level 1 (Sections):** `surface_container_low`
*   **Level 2 (Interaction Cards):** `surface_container` or `surface_container_highest`
*   **Level 3 (Floating Menus):** `surface_container_lowest` (White) to create a "lifted" effect.

### The "Glass & Gradient" Rule
To add "soul" to the interface:
*   **Gradients:** Use a subtle linear gradient (135°) from `primary` to `primary_container` for hero sections and primary CTAs. This creates depth that a flat hex code cannot achieve.
*   **Glassmorphism:** For floating navigation or modal overlays, use semi-transparent surface colors with a `20px` backdrop-blur. This ensures the vibrant teal or deep navy "bleeds" through the UI, making the experience feel integrated and fluid.

---

## 3. Typography: The Editorial Voice

We pair **Manrope** (Display/Headlines) with **Inter** (Body/Labels) to create a high-contrast, modern hierarchy.

*   **Display & Headline (Manrope):** Use `display-lg` (3.5rem) for hero statements. The wider tracking and geometric builds of Manrope convey a sense of modern authority.
*   **Body & Titles (Inter):** Use `body-lg` (1rem) for readability. Inter’s tall x-height ensures that complex financial data remains legible even at smaller sizes.
*   **Intentional Asymmetry:** Don't center-align everything. Use `headline-lg` left-aligned with a significant `body-lg` offset to create an editorial, "magazine" feel.

---

## 4. Elevation & Depth

### The Layering Principle
Depth is achieved by "stacking" the surface-container tiers. Place a `surface_container_lowest` card on a `surface_container_low` section to create a soft, natural lift without a single line of code dedicated to a "border."

### Ambient Shadows
When a floating effect is required (e.g., a primary action card), use an **Ambient Shadow**:
*   **Blur:** 32px – 64px
*   **Opacity:** 4% – 8%
*   **Color:** Use a tinted version of `on_surface` (#000767) rather than pure black to keep the shadows feeling "airy."

### The "Ghost Border" Fallback
If a border is legally or functionally required for accessibility:
*   Use `outline_variant` at **20% opacity**.
*   **Forbid** 100% opaque, high-contrast borders. We want the eye to flow, not to get trapped in boxes.

---

## 5. Component Strategy

### Buttons
*   **Primary:** Gradient fill (`primary` to `primary_container`), `md` (0.75rem) rounded corners, white text.
*   **Secondary:** Ghost style. No background, `secondary` text color, and a `secondary_fixed` subtle glow on hover.
*   **Padding:** Use generous horizontal padding (e.g., 32px) to give actions a "premium" weight.

### Input Fields
*   **Style:** `surface_container_high` background. No border. 
*   **Focus State:** A 2px "inner glow" using the `secondary` teal color.
*   **Labels:** Use `label-md` in `on_surface_variant` positioned strictly above the field, never inside as placeholder text.

### Financial Cards & Lists
*   **Forbidden:** Divider lines between list items.
*   **The Alternative:** Use 16px of vertical white space and a subtle background hover state (`surface_container_highest`) to define the row.
*   **Data Visualization:** Use the `secondary` (#00BFA5) for growth/positive trends and `tertiary_container` for neutral/historical data.

### Progress Gauges (Context Specific)
*   For student loan tracking or savings goals, use thick, rounded stroke "donuts" with a gradient of `secondary` to `secondary_fixed` to visualize "moving" energy and progress.

---

## 6. Do’s and Don’ts

### Do:
*   **Embrace White Space:** Treat "empty" space as a design element, not a gap to be filled.
*   **Use Roundedness Scale:** Stick to `md` (0.75rem/12px) for cards and `full` (9999px) for chips and pills.
*   **Layer Surfaces:** Use the Material surface tokens to create a 3D environment.

### Don’t:
*   **No "Pure" Grey:** Never use #000 or #CCC. All neutrals must be tinted with the deep navy (`on_surface`) to maintain brand warmth.
*   **No Rigid Grids:** Occasionally break the grid. Allow an image or a headline to bleed off-center to create a bespoke, custom-built feel.
*   **No Default Shadows:** Avoid the "dirty" look of standard drop shadows. If it looks like a 2010 web app, the shadow is too dark.