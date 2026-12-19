# Services overview

## Product intention

The overview sits between the homepage and the three service-specific journeys. A visitor can select a service in the hero, open the detailed journey, or select an exact quotation task from the directory without navigating through the detail page first. For several jobs, a direct WhatsApp conversation remains available. No pricing, verified employee claims, availability promise, or treatment advice is introduced.

## Approach and alternatives

| Approach | Complexity | Maintenance | Cost | Lock-in |
|---|---|---|---|---|
| React-controlled tabs + CSS (selected) | Low | Low | None | None |
| Radix Tabs / shadcn | Low | Low | None | Low |
| Motion animation library | Medium | Medium | None for basic open-source animation | Medium |
| Swiper slider | Medium | Medium | None for core features | Medium |
| WebGL distortion shader | High | High | GPU/device and testing overhead | High |

A three-state selector doesn't need a carousel dependency. We already have the shared keyboard-selection helper and typed service taxonomy. A restrained CSS crossfade retains the cinematic intent from the design references without requiring graphics acceleration or auto-rotation. Prefers-reduced-motion disables the crossfade and entrance animation. Background images are decorative because the active panel provides the actual service information.

The differentiator is service discovery and immediate quote handoff, not novelty effects. All three categories remain visible even on a small screen; task links reuse the existing model and avoid a duplicate service taxonomy.

```mermaid
flowchart TD
  Home --> Overview["/services"]
  Nav --> Overview
  Overview --> Hero["Visitor-controlled service selector"]
  Hero --> Detail["/services/:id"]
  Hero --> Quote["/quote?service=id"]
  Overview --> Directory["Task directory"]
  Directory --> QuoteTask["/quote?service=id&task=task"]
  Detail --> Overview
  Overview --> Contact["WhatsApp or general enquiry"]
```

Service selection itself is O(1). Rendering the hero is O(S) for S service categories; the directory is O(T) for T supported tasks. This is a static, client-side operation; it adds no API, authentication, or stored user data. The quotation model remains the canonical validation and WhatsApp handoff.

## Assets

All three are generated campaign photographs, not photographs of verified company personnel or property. Images were generated with the built-in ImageGen tool, inspected, then encoded as WebP for the repo. 1800 × 750 each; total under 240 KiB. CSS darkens the copy area and applies only mild defocus to the full-bleed background; mobile uses a local fade into charcoal for legibility. The existing detail photos become straight, flat directory gateways; the homepage stays unchanged, including its older art assets.

### `delivery`

Saved asset: `public/media/service-overview/delivery.webp`

Prompt:

> Use case: ads-marketing. A single wide, cinematic 2.4:1 photographic hero for a Durban local delivery company, visually confident commercial editorial. One clear recognizable service action: a kraft parcel being handed across a clean dispatch counter, cropped at the wrists so no face or portrait, two natural hands supporting the parcel naturally from underneath, captured at the decisive moment of handover. Low, slightly oblique camera angle, package in the right half, left half a softly defocused warm-charcoal interior and subtle light falloff with quiet negative space. Natural side light from window, crisp carton texture, a restrained small yellow tape detail. Warm white, charcoal, soft golden daylight, desaturated natural tones; not dark sepia. Sophisticated shallow depth of field, believable real photography, subtle background motion, premium editorial framing. No van, property exterior, multiple scenes, face, uniform logo, stock-photo posing, labels, text or watermark. One single coherent moment, not a collage. Hero asset, no typography.

### `property-maintenance`

Saved asset: `public/media/service-overview/property-maintenance.webp`

Prompt:

> Use case: ads-marketing. A wide 2.4:1 photography campaign hero about property maintenance, for the same restrained warm-neutral LA COST campaign. One striking scene: an experienced tradesperson using a small cordless electric sander to restore a timber surface inside an airy workshop, the camera very low at the edge of the timber, sunlight grazing across the grain and a few dust motes catching light in the air. Crop hands and torso, no face portrait; worker wears appropriate protective equipment in any visible area and depicts legitimate everyday work, not a staged product photo. Main action and beautifully lit texture concentrated in right half of wide composition; left half calm atmospheric background of soft charcoal shadow and out-of-focus pale workshop materials, enough quiet dark negative space for white page text. Realistic neutral charcoal tool with restrained yellow grip, golden daylight and natural wood, no blue requirement, no oversaturated colours, no brown-filtered sepia. Editorial cinema frame, clear task, restrained depth-of-field. No house exterior, vehicle, typography, logos, mismatched hands, collage or watermark. One coherent service moment.

### `pest-control`

Saved asset: `public/media/service-overview/pest-control.webp`

Prompt:

> Use case: ads-marketing. Wide cinematic editorial 2.4:1 hero photograph for a local pest control service, same warm-neutral campaign grading as contemporary industrial editorial photography. One clear scene: an inspector in neat neutral charcoal work trousers kneeling beside the base of a modest clean commercial storeroom cabinet, checking a small professional closed pest-monitoring station with a compact inspection flashlight, camera at floor level so cabinet and pool of light have sculptural depth, subtle signs of purposeful inspection. Hands realistic in appropriate gloves; face not visible and no full-body portrait. Action on right half, left half naturally softly defocused shadowed neutral floor and negative space. Natural side daylight spilling through a distant window, warm concrete, restrained charcoal, off-white, soft ochre or brass reflections only, no mandatory blue. Natural shallow depth of field, cinematic without being ominous or dirty. No pest close-up, chemicals, sprayer, text, logos, house exterior, split frame, fake AI collage or watermark. One single realistic task, recognizable service readiness.

## Checks

- Production build and 17 unit tests.
- Manual browser automation: each hero background, tab, two CTA destinations, keyboard wrapping/Home/End and reduced motion; all 17 direct task links; all three service breadcrumbs; no horizontal overflow at 1440, 820, 680, 390 and 320 px; no page errors.
- Navigation Services link and title target the new overview route. Home's in-page discovery anchor remains unchanged.

