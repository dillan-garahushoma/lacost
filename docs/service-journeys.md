# LA COST service journeys

## Composition and why

These pages are deliberately **not** a shared generic service-detail template. Shared navigation, breadcrumb, actions and closing components retain cohesion; each opening and interaction has its own layout.

| Journey | First frame | Useful interaction | Reassurance / conversion |
|---|---|---|---|
| Delivery | Horizontal headline and panoramic close-up of parcels being loaded | Choose delivery type, enter collection and destination suburbs, swap them if needed, continue to the existing quote flow | Collection information, task-specific FAQ and direct contact |
| Maintenance | Large portrait architectural detail alongside editorial typography | Vertical keyboard-accessible task index; selected panel explains scope and what to share | Materials, access and scope discussion, FAQ and quote |
| Pest control | Calm sunlit kitchen, no fear-based imagery; image-first asymmetric split | Native radio concern selector, including unknown concern; contextual detail and task-preselected quote | What to tell Elias, credential / scope confirmation, FAQ and quote |

## Colour discipline

Warm white and charcoal dominate the interface. Golden yellow is a natural brand cue and occasional selection highlight. #2563EB is only used in the existing primary actions, links and accessible focus rings. Blue is NOT mandatory in photography. Generated photographs were revised to remove oversized cobalt surfaces, blue uniforms and repeated blue props. The previously generated homepage campaign is untouched because a separate homepage redesign is in progress.

Three images in `public/media/services` are original AI-generated illustrations, not verified LA COST personnel, vehicles, properties, or completed projects. Obtain client approval before publication and replace with genuine photographs if available.

## Alternatives

| Option | Complexity | Maintenance | Cost | Lock-in |
|---|---|---|---|---|
| Existing React/router + native controls (selected) | Low | Low | No additional runtime dependency | Low |
| shadcn/Radix Tabs and Radio Group | Medium | Low | Open source | Low |
| Motion library for transitions | Medium | Medium | Free core | Low–medium |
| External booking/quote SaaS | Medium | Medium/high | Provider dependent | High |

Native controls and an existing roving tab helper meet the bounded interactions. Existing quote workflow remains the source of truth; no invented booking, availability lookup, price calculation, tracking, or regulated-service credentials.

```mermaid
flowchart LR
  D[Delivery route enquiry] -->|Validated route in router state| Q[Existing quote workflow]
  M[Maintenance task explorer] -->|Service/task| Q
  P[Pest concern selector] -->|Service/task| Q
  Q --> V[Review]
  V --> W[Explicit WhatsApp handoff]
```

Service selection and lookup are O(n) over bounded lists; tab movement O(1); suburb validation O(n) over a maximum of 100 characters. Suburb values are carried through router history state, not the URL query parameters. No backend is introduced.

## Photography prompts

Generated and revised with the built-in image generation tool. The originals and revisions were visually inspected. Only restrained-colour revisions were selected and encoded as WebP.

### delivery-hero — base

Use case: photorealistic-natural. Premium editorial campaign photography for LA COST local services in Durban, South Africa. Believable ordinary South African homes and working environments, warm ivory and charcoal neutrals, deliberate cobalt blue #2563eb and small golden yellow #ffcc05 details integrated naturally. Candid real-world textures, natural daylight, carefully composed architectural photography, restrained cinematic colour, not a glossy staged stock image, no fake business branding, logos, text, watermarks, signage, legible plates, or real private addresses. All scenes illustrative, not real LA COST employees or projects. Wide horizontal panorama 2.35:1 for a delivery service webpage. Perspective from near the open side cargo door of a compact unbranded white delivery van, looking along the tidy cargo opening and out towards a modest sunlit suburban Durban street. The main focal point is a courier's hands lifting a medium plain kraft cardboard parcel from the van at center-left, with several neatly placed small parcels and a believable cobalt blue woven cargo strap and subtle golden-yellow handling equipment. Human hands and partial torso only, no face visible. Strong architectural lines of the van, depth to a sunlit cream boundary wall, green shade trees and distant residential hills, natural warm light with realistic shadows. Capture a decisive moment of movement and care, accurate parcel scale and practical scene, distinct from a posed parcel handover. Make the wide photo readable without text, focal details in middle, no clutter or exaggerated quantities.

### maintenance-hero — base

Use case: photorealistic-natural. Premium editorial campaign photography for LA COST local services in Durban, South Africa. Believable ordinary South African homes and working environments, warm ivory and charcoal neutrals, deliberate cobalt blue #2563eb and small golden yellow #ffcc05 details integrated naturally. Candid real-world textures, natural daylight, carefully composed architectural photography, restrained cinematic colour, not a glossy staged stock image, no fake business branding, logos, text, watermarks, signage, legible plates, or real private addresses. All scenes illustrative, not real LA COST employees or projects. A vertical portrait 4:5 architectural editorial photo for property maintenance, framing the exterior corner of a beautifully kept but modest South African home, ivory stucco, deep cobalt blue-painted exterior timber gate or door, aged brass/steel fittings and subtle leafy shadows. A skilled tradesperson in a charcoal work shirt is partially visible at frame edge, hands carefully adjusting a properly mounted metal door hinge with a manual screwdriver; a small worn golden-yellow tool case rests below on paving. No visible face, real details of wood grain, clean joinery and plaster, side daylight, strong visual geometry and warm tactile texture. The central focus is the human action and the doorway, not a luxurious house, not a staged portrait, no synthetic cutaway. Leave moderate breathing room, no readable text.

### pest-hero — base

Use case: photorealistic-natural. Premium editorial campaign photography for LA COST local services in Durban, South Africa. Believable ordinary South African homes and working environments, warm ivory and charcoal neutrals, deliberate cobalt blue #2563eb and small golden yellow #ffcc05 details integrated naturally. Candid real-world textures, natural daylight, carefully composed architectural photography, restrained cinematic colour, not a glossy staged stock image, no fake business branding, logos, text, watermarks, signage, legible plates, or real private addresses. All scenes illustrative, not real LA COST employees or projects. Wide 2:1 architectural interior editorial photograph, a calm well cared for everyday Durban residential kitchen looking out through a partially open window into subtropical greenery. Warm ivory matte cabinets, subtle charcoal stone worktop, blue-painted window frame or blue ceramic detail, small natural muted golden-yellow object such as lemons on counter. Bright filtered summer daylight, visually peaceful, lived-in but uncluttered, believable affordable home not luxury showroom. No people, no insects, no rodents, no chemical containers, no trap imagery, no claims of treatment or safety. The image communicates peace of mind and a cared-for home, the architecture and lighting are the focal point. Strong horizontal composition and clear depth, no text or overlays.


### delivery-hero — colour restraint revision

Change exclusively the courier's saturated blue shirt to a practical muted charcoal grey shirt with subtle fabric texture, and make the wide blue cargo strap more muted slate-blue rather than bright saturated cobalt. Keep the small naturally golden-yellow dolly handle, parcels, hands, van, lighting, greenery, street, all framing and photographic detail identical. Blue should be a small functional accent, not the main color. Match natural light and shadows. Do not introduce text, logos or graphics. Keep same wide aspect ratio.

### maintenance-hero — colour restraint revision

Change only the saturated blue-painted gate and window frame to naturally weathered dark charcoal grey painted wood, preserve their exact construction grain and trim and hinge and screws. Keep the golden yellow tool case and small yellow screwdriver grip, worker hands, warm ivory textured wall, greenery, shadow patterns, lighting, camera angle and overall composition exactly. Introduce at most a very subtle cool slate-blue reflection on window glass, no other bright blue objects. Refined warm-neutral architectural photo with brand yellow as a small real-world object. No text, logo or graphic. Preserve the portrait aspect ratio.

### pest-hero — colour restraint revision

Change saturated cobalt window frame to natural dark graphite metal, the dark blue stove pot to charcoal, the patterned cobalt ceramic utensil holder to warm off-white, the foreground cobalt bowl to warm neutral grey, the blue dish towel to oatmeal linen. Retain only one small subdued blue ceramic bowl near center as a subtle accent; keep the yellow lemons, warm light, cabinetry, counters, greenery beyond the window and photographic composition exactly. Preserve realistic material detail and shadows. No additions, no text or graphic overlays, keep same wide aspect ratio.

