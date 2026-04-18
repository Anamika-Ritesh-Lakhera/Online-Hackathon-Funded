# Design System Documentation: Fintech Editorial

## 1. Overview & Creative North Star: "The Architectural Ledger"

To design for fintech is to design for trust. However, "trust" in the modern era is no longer communicated through heavy borders and literal metaphors of vaults. This design system is built on the **"Architectural Ledger"** philosophy: an editorial-grade experience that uses vast negative space, tonal layering, and precision typography to convey authority.

We move beyond the "boxed-in" look of legacy banking. By utilizing intentional asymmetry, overlapping surfaces, and a "No-Line" rule, we create a digital environment that feels fluid yet indestructible. The goal is to make the user feel they are interacting with a high-end financial publication, not just a transactional tool.

---

### 2. Colors: Tonal Architecture

Color in this system is used to define space rather than decorate it. We rely on a sophisticated hierarchy of neutral surfaces to create depth without visual clutter.

#### The Palette
- **Primary High-Trust:** `primary` (#003d9b) and `primary_container` (#0052cc). Use these for core actions and brand anchors.
- **Success & Growth:** `tertiary_container` (#006844) and `tertiary_fixed` (#82f9be). A vibrant, sophisticated green for positive growth and completed states.
- **Neutral Foundation:** `background` (#f8f9fb) and a spectrum of `surface_container` tiers.

#### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to section off parts of the UI.
Standard UI relies on "boxes within boxes." We do not. To separate content, use **Background Shifts**. A `surface_container_low` sidebar should sit directly against a `surface` background. The boundary is the color change itself. This creates a more seamless, premium feel.

#### Surface Hierarchy & Nesting
Treat the interface as physical layers of fine paper.
- **Base Level:** `background` (#f8f9fb).
- **Secondary Level:** `surface_container_low` (#f3f4f6).
- **Interactive Level:** `surface_container_lowest` (#ffffff) for cards and primary content blocks.
- **Floating Level:** `surface_bright` with Glassmorphism.

#### The "Glass & Gradient" Rule
To avoid a flat "Bootstrap" aesthetic:
- **CTAs:** Use a subtle linear gradient from `primary` to `primary_container` at a 135° angle. This adds "soul" and a tactile, curved quality to buttons.
- **Floating Modals:** Use `surface_container_lowest` at 80% opacity with a `24px` backdrop-blur. This ensures the UI feels integrated into a singular environment.

---

### 3. Typography: Editorial Authority

We use **Inter** as our typographic engine. It is balanced, highly legible, and carries a neutral but modern tone.

- **Display Scales (`display-lg` to `display-sm`):** Reserved for high-impact data points (e.g., account balances). Use these to create "hero moments" in the UI.
- **Headline & Title:** Use `headline-md` for page titles. Tighten the letter-spacing by `-0.02em` for headlines to give them a premium, "set" look.
- **Body & Labels:** `body-md` is your workhorse. Use `label-md` in all-caps with `0.05em` letter-spacing only for small metadata or section headers to create a rhythmic hierarchy.

The contrast between a `display-lg` balance and a `label-sm` timestamp creates the "Editorial" look—celebrating the data that matters while tucking away the secondary details.

---

### 4. Elevation & Depth: Tonal Layering

Traditional shadows are often a crutch for poor layout. In this system, depth is achieved primarily through color stacking.

- **The Layering Principle:** Place a `surface_container_lowest` (Pure White) card on a `surface_container_low` (Light Grey) background. The 10px (`DEFAULT`) corner radius will catch the light naturally.
- **Ambient Shadows:** Shadows are only permitted for "raised" elements like Modals or Floating Action Buttons. Use a 3-tier shadow:
  - `0px 4px 20px rgba(0, 61, 155, 0.04)` (A tinted shadow using a hint of the `on-surface` color to mimic natural refraction).
- **The Ghost Border Fallback:** If accessibility requires a border (e.g., in high-contrast situations), use `outline_variant` at **15% opacity**. It should be felt, not seen.

---

### 5. Components: Precision Primitives

#### Buttons
- **Primary:** Gradient fill (`primary` to `primary_container`), 10px radius, `on_primary` text. No border.
- **Secondary:** `surface_container_high` background with `primary` text. This feels "embedded" rather than "floating."
- **States:** On hover, shift the gradient 10% brighter. On press, scale the component to 0.98.

#### Cards & Lists
- **The Forbid Rule:** Divider lines are strictly forbidden between list items. Use `16px` of vertical white space (from the spacing scale) or a subtle hover state shift to `surface_container_highest` to define rows.
- **Interactive Cards:** Use `surface_container_lowest`. On hover, do not add a shadow; instead, transition the background to `surface_bright`.

#### Input Fields
- **Default State:** `surface_container_low` background, no border.
- **Focus State:** 1px "Ghost Border" using `primary` at 40% and a subtle 2px outer "glow" of the same color.
- **Typography:** Placeholder text should be `outline` color, moving to `on_surface` when active.

#### High-Trust Fintech Components
- **The "Activity Feed":** Use a vertical staggered layout. Each entry is a `surface_container_lowest` chip.
- **The "Balance Hero":** Use `display-lg` for the amount, paired with a `tertiary` (green) `label-md` badge for percentage change.

---

### 6. Do's and Don'ts

#### Do
- **Do** embrace white space. If a layout feels crowded, remove a border and add 12px of padding.
- **Do** use `primary_fixed_dim` for disabled states. It maintains brand presence while signaling inactivity.
- **Do** ensure all interactive elements have a minimum 44px hit zone, even if the visual element is smaller.

#### Don't
- **Don't** use pure black (#000000) for text. Use `on_surface` (#191c1e) to maintain a soft, premium legibility.
- **Don't** use standard "drop shadows" with grey colors. Always tint your shadows with the primary brand hue to keep the "Light" feeling clean.
- **Don't** use more than two different font weights on a single screen. Rely on size and color (e.g., `on_surface_variant`) for hierarchy first.

---

### 7. Implementation Tokens

| Token | Value | Role |
| :--- | :--- | :--- |
| **Radius-Default** | `0.5rem` (10px) | Standard containers/buttons |
| **Radius-Large** | `1rem` (16px) | Main dashboard cards |
| **Shadow-Ambient** | `0 10px 40px -10px rgba(0,0,0,0.08)` | Floating Modals |
| **Surface-Base** | `#f8f9fb` | Main background |
| **Surface-Card** | `#ffffff` | Floating content blocks |

By strictly adhering to tonal shifts over structural lines, this design system ensures the platform feels sophisticated, expensive, and—above all—trustworthy.