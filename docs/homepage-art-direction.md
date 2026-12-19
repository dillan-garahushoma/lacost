# Homepage art direction

## Experience flow

The page is designed as distinct compositions, not a stack of interchangeable cards.

1. **First view:** concise business proposition, direct quote, three immediately visible and actionable fan photographs. Each photograph opens a dedicated service page. Preserve first-fold visibility at a 1366×768 laptop.
2. **Service studio:** a quiet vertical selection rail controls one large editorial photograph and contextual service information; featured task links open a service- and task-preselected enquiry. This avoids making users scroll through a large list. All tabs are keyboard- and touch-accessible; nothing autoplays.
3. **Process:** one continuous illustrated route explains scope, quote and arrangements. No cards, decorative numbers or invented performance claims. The final yellow milestone links back to the brand identity.
4. **Local coverage:** a reverse image/text composition. The original vector neighbourhood scene is schematic—not a real coverage map. It can be replaced by a commissioned local campaign visual. Exact service coverage must be confirmed with Elias.
5. **Closing:** questions and contact actions sit adjacent rather than occupying two separate template sections. The conversation illustration stays intentionally simple.

The spotlight primitive remains in the relevant quote-service and individual task choices. It is not applied to every static homepage region. The fan and service explorer use lightweight CSS movement and reduced-motion support.

## Asset handoff

The homepage now uses six original AI-generated campaign photographs; the hero and explorer have distinct compositions. These illustrative images do not show verified LA COST staff, equipment or completed work. The prompt set is recorded in [homepage photography prompts](homepage-photography-prompts.md).

The independent slots in `src/lib/home-visuals.ts` now reference optimised WebP files in `public/media/home/`, with intrinsic dimensions and descriptive alt text. The optional local coverage photograph has not been produced; the schematic artwork remains in place.

| Slot | Target composition | Intent |
|---|---|---|
| `delivery-fan.webp` | Portrait 4:5 or 3:4, medium/close editorial framing; lower 25% calm or dark enough for white text. | Recognisable parcel handover or delivery van; yellow accent in a real object, subtle cobalt blue. |
| `maintenance-fan.webp` | Portrait 4:5 or 3:4. The subject and task centered so the rotated crop stays legible. | Hands-on upkeep and tools, blue workwear or equipment, daylight, warm textured material. |
| `pest-fan.webp` | Portrait 4:5 or 3:4, recognisable pest inspection context; avoid unsettling close-ups. | Responsible inspection of a property, subtle blue clothing/equipment and warm surfaces; no staged treatment claims. |
| `delivery-feature.webp` | Wide image approximately 2:1, central subject, natural documentary context. | Different view from the fan: collection and delivery, human/vehicle relationship, sense of movement. |
| `maintenance-feature.webp` | Wide image approximately 2:1, real-scale action at a property. | Demonstrate the work, not a posed headshot; intentional blue and yellow objects. |
| `pest-feature.webp` | Wide image approximately 2:1, professional inspection scene, no explicit chemicals or unverified procedures. | Show care and examination of a property, not fear or infestation. |
| `local-coverage.webp` (optional) | Landscape ~2.1:1; leafy, modest Durban neighbourhood atmosphere, no identifiable addresses or claims of actual jobs. | Local groundedness; warm white building materials and accent colours integrated through the environment. |

Creative direction: use one photographic language, consistent daylight, warm off-white/charcoal neutrals with intentional cobalt and yellow objects rather than applying arbitrary colour overlays. The feature compositions should not repeat the fan crops. Avoid invented company uniforms/logos, identifiable private addresses, luxury mansion imagery and generic stock-style handshakes.

The process illustration and conversation illustration already use original inline line art, so no raster replacement is required unless we intentionally commission a new illustration system.

## Implementation choices

| Option | Complexity | Maintenance | Cost | Lock-in |
|---|---|---|---|---|
| Source-owned accessible tabs + CSS (selected) | Low | Low | No additional runtime cost | Low |
| shadcn/Radix Tabs | Low–medium | Low | Free/open source | Low |
| Swiper carousel | Medium | Medium | Depends on edition | Low–medium |
| GSAP Flip or WebGL gallery | Medium–high | Motion, GPU and fallback checks | Engineering overhead | Medium |

We retained the dependency-light approach because showing every service option is a functional requirement, and the new section only changes one contextual panel. A library becomes worthwhile if gestures, nested tab primitives or complex animation are required. Tab navigation is O(1); service and task lists are bounded and use O(n) rendering. CSS transitions are motion-aware.

```mermaid
flowchart LR
 Hero[Hero fan] --> Detail[Dedicated service]
 Hero --> Browse[Service studio]
 Browse --> Detail
 Browse --> Quote[Task-preselected quote]
 Detail --> Quote
 Quote --> Review[Review] --> WA[Explicit WhatsApp handoff]
 Hero --> Journey[Illustrated process]
 Journey --> Local[Local availability]
 Local --> FAQ[FAQ and enquiry]
 FAQ --> Quote
```
