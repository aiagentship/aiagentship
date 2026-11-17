# Liquid glass for Intelligent Systems

## Context and goals

Apply the user's glass design brief to the deep-green-and-cream identity. Preserve the Intelligent Systems content and offers; replace primary CTA destinations with Intelligent Systems Lite. The sample dark cyan/violet palette is a material reference for the 2026 rebrand colours below.

## Tokens and foundations

- Cream base: #F6F3EC; warm gradient end: #ECE7DA.
- Deep green for headings, navigation and footer: #0F3D3E; amber CTA accent: #E8A317; soft teal for links and highlights: #2A8C82.
- Ink: #16211F; muted sage ink: #55665F / #5F706A; sage hairlines: rgba(138,154,148,.4); pale light: #FFFDF8.
- Inter for display and body; Geist Mono for dashboard data only.
- Main content width: 1200px; mobile side padding: 24px.
- Section spacing: 96px desktop, 64px mobile; 8px rhythm.
- Panel radius: 24px; dashboard shell: 32px; chips and buttons: pills.
- Glass: translucent white, 20px backdrop blur, light edge and inset highlight. Strong glass increases opacity for navigation and highlighted pricing. Nested tiles use translucent surfaces without additional backdrop filters.

## Component rules

Floating glass navigation presents Intelligent Systems, use cases, packages, process, FAQ and a Lite CTA. Mobile navigation has an explicit toggle, expanded state, keyboard support, Escape dismissal and focus restoration.

Hero uses the existing promise with a source-aware dashboard labelled Sample data. KPI cards, a line chart and a ranked research table illustrate the actual product category without implying real client results.

All cards, pricing tiers, chips, buttons, comparison table, FAQ items, footer and shared input primitives use the glass material. Accent buttons use a solid amber tint with dark ink text for contrast. Pointer hover lifts cards 4px and adds an edge spotlight; keyboard focus has a visible solid teal ring. Disabled buttons and inputs remain visibly distinct and cannot activate.

Comparison data uses a semantic table in its own horizontal scroll container; the page itself must not overflow on mobile. Department content remains visible on touch and keyboard devices, rather than requiring hover to read workflows.

FAQ uses a single-open, collapsible Radix accordion with standard keyboard controls. Visible and structured FAQ content retain the same shared source.

## Motion, accessibility and fallback

Three slow ambient orbs and a fine texture sit behind content. One soft pointer glow also sits behind the panels. Decorative elements never capture clicks or appear above text. Spotlight uses CSS variables on eligible panels; nested panels do not receive extra blur layers.

Decorative pointer effects are disabled for touch/coarse pointers and reduced motion. Reduced motion also disables orbs, scroll reveals, marquee and hover transforms. Content is visible before JavaScript and when IntersectionObserver is unavailable. Reveal animation happens once without hiding SSR content.

Unsupported backdrop-filter falls back to a more opaque warm surface. Contrast is checked for body, muted text, buttons, labels and focus indicators over the lightest and darkest expected surfaces. Do not rely on transparency alone to communicate states.

## Content and migration

Keep public WebMCP tool names compatible. Keep primary destinations consistent through one shared CTA URL used by the page, agent guides and Markdown negotiation. Preserve real offering details; do not introduce fabricated testimonials or client metrics. Dashboard values are explicitly sample data.

Remove broad utility overrides that blur every background element. Use explicit glass classes so icons, separators, progress bars and nested dashboard tiles do not acquire unnecessary compositing layers.

## QA

- Desktop and mobile screenshots: clear text, coherent glass surfaces, no clipped controls.
- All primary CTAs use https://whop.com/ai-agentship-com/intelligent-systems-lite/.
- FAQ: keyboard opening, ArrowDown navigation, exactly one open answer.
- Mobile menu: keyboard activation, correct anchors, closes after selection and Escape.
- No horizontal page overflow at 390px; comparison table scrolls independently.
- Reduced motion and touch: no pointer effects; all content remains available.
- Browser fallback: panels remain readable without backdrop-filter.
- Type checking, build, scanner regressions, credential scan, browser tests and independent review pass before publishing.
