# Graph Report - zelvora-site  (2026-11-16)

## Corpus Check
- Corpus is ~12,012 words - fits in a single context window. You may not need a graph.

## Summary
- 184 nodes · 218 edges · 22 communities (18 shown, 4 thin omitted)
- Extraction: 76% EXTRACTED · 24% INFERRED · 0% AMBIGUOUS · INFERRED: 52 edges (avg confidence: 0.87)
- Token cost: 1,428,647 input · 0 output

## Community Hubs (Navigation)
- Agent Althy 1 et brief KINGFISHER
- Règles projet et SEO
- Démo Rénovations Belair
- Tarifs et formulaire devis
- Démos et accessibilité accueil
- Démo Chez Marguerite
- Moteur narratif des démos
- Bannière Open Graph
- Photo cuisine rénovée
- Photo salle restaurant
- Photo intérieur salon
- Logo SVG Zelvora
- Photo chef en dressage
- Photo dessert dressé
- Photo brushing salon
- Photo menuiserie chantier
- Photo salle de bain
- Photo coloration balayage
- En-tête et menu mobile
- Étapes de la démarche
- Section services
- Section Pourquoi Zelvora

## God Nodes (most connected - your core abstractions)
1. `Chez Marguerite demo page (fictitious Montréal bistro)` - 9 edges
2. `Rénovations Belair demo page (fictitious renovation contractor)` - 8 edges
3. `Studio Noa demo page (fictitious Laval hair salon)` - 8 edges
4. `Pricing Section (Forfaits)` - 7 edges
5. `Merci Form Confirmation Page` - 7 edges
6. `Althy 1 (cinematic video-hero landing page agent)` - 7 edges
7. `Zelvora Enterprise Homepage (index.html)` - 6 edges
8. `OfferCatalog: Forfaits de creation de site web` - 6 edges
9. `Netlify Form devis` - 6 edges
10. `KINGFISHER reference brief` - 6 edges

## Surprising Connections (you probably didn't know these)
- `Table reservation demo form` --semantically_similar_to--> `Three-step appointment booker (service, slot, contact)`  [INFERRED] [semantically similar]
  demos/restaurant.html → demos/salon.html
- `Three-Currency Pricing Rule (CAD, USD, EUR)` --rationale_for--> `Pricing Section (Forfaits)`  [INFERRED]
  CLAUDE.md → index.html
- `Netlify Form Preservation Rule` --rationale_for--> `Netlify Form devis`  [INFERRED]
  CLAUDE.md → index.html
- `Netlify Forms Inbox` --references--> `Netlify Form devis`  [INFERRED]
  README.md → index.html
- `404 Page introuvable` --semantically_similar_to--> `Merci Form Confirmation Page`  [INFERRED] [semantically similar]
  404.html → merci.html

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Quote Request Conversion Flow** — index_plan_preselect, index_devis_form, index_form_validation, merci_confirmation_page, readme_netlify_forms_inbox [INFERRED 0.85]
- **Three-Currency Pricing Consistency** — index_prices, index_offer_catalog, index_pricing_section, index_currency_switcher, claude_three_currency_rule [INFERRED 0.85]
- **Fictional Demo Concepts Showcased Across Homepage** — index_chez_marguerite, index_studio_noa, index_renovations_belair, index_kinds, index_reel_section, index_signature_projects, index_demo_disclaimer [EXTRACTED 1.00]
- **Duplicated scroll-story crossfade engines across demos (3 steps, 3 images, rAF, reduced-motion/mobile fallback)** — demos_renovation_render, demos_restaurant_update, demos_salon_render, demos_renovation_zv_immersive_narrative_pattern [INFERRED 0.95]
- **Demo forms intercepted by .demo-form submit handlers that only show a 'démonstration' status message** — demos_renovation_demo_form_submit, demos_restaurant_demo_form_submit, demos_salon_demo_form_submit, demos_renovation_estimation_form, demos_restaurant_reservation_form, demos_salon_booking_form [INFERRED 0.95]
- **Per-vertical demo palettes overriding the shared demo.css** — demos_renovation_forest_gold_palette, demos_restaurant_brick_palette, demos_salon_plum_palette [INFERRED 0.85]
- **Cinematic video-hero recipe (darken word, color sampling, REVEAL_AT choreography, thumbnails)** — _claude_agents_althy_1_giant_word_darken_blend, _claude_agents_althy_1_word_mask_fade, _claude_agents_althy_1_runtime_color_sampling, _claude_agents_althy_1_reveal_choreography, _claude_agents_althy_1_video_frame_thumbnails, _claude_agents_althy_1_reveal_at [EXTRACTED 1.00]
- **Reveal safety paths sharing one idempotent reveal()** — _claude_agents_althy_1_never_blank_hero, _claude_agents_althy_1_reduced_motion_handling, _claude_agents_althy_1_replay_button, _claude_agents_althy_1_reveal_at [EXTRACTED 1.00]
- **Non-negotiable quality rules for Althy 1 pages** — _claude_agents_althy_1_single_file_rule, _claude_agents_althy_1_font_fallbacks_local_hosting, _claude_agents_althy_1_visual_style_rules, _claude_agents_althy_1_accessibility_rules, _claude_agents_althy_1_responsive_900px, _claude_agents_althy_1_honest_content_rule [EXTRACTED 1.00]
- **OG image marketing message (brand, promise, offer, call to action)** — og_zelvora_logo, og_headline, og_tagline, og_devis_gratuit_cta [INFERRED 0.85]
- **Renovated kitchen design features** — demos_img_reno_cuisine_waterfall_kitchen_island, demos_img_reno_cuisine_high_gloss_cabinetry, demos_img_reno_cuisine_pendant_lighting, demos_img_reno_cuisine_built_in_wall_ovens [INFERRED 0.85]

## Communities (22 total, 4 thin omitted)

### Community 0 - "Agent Althy 1 et brief KINGFISHER"
Cohesion: 0.09
Nodes (12): Althy 1 (cinematic video-hero landing page agent), Brief typefaces: Instrument Serif, Manrope, JetBrains Mono, Demo placement in demos/<nom>/index.html, never the root index.html, Kingfisher hero layout (legibility overlay, nav, left copy, right card cluster, bottom strip), KINGFISHER reference brief, Kingfisher hero video (thinkingods.com hero.mp4), Palette tokens on :root (--bg, --ghost, --orange, --teal, --paper, --ink, --panel...), Playwright verification (1440x900 and 390x844, reduced motion, unreachable video, screenshots) (+4 more)

### Community 1 - "Règles projet et SEO"
Cohesion: 0.11
Nodes (19): 404 Page introuvable, Althy 1 Agent (cinematic video-hero landing pages), KINGFISHER Reference Brief, Claude Code Project Instructions, Visual Identity (teal, sun, ink, mint, mist; Bricolage Grotesque + Figtree), FAQ Section (details/summary), FAQPage Schema, Self-hosted @font-face (Bricolage Grotesque, Figtree) (+11 more)

### Community 2 - "Démo Rénovations Belair"
Cohesion: 0.11
Nodes (22): Demo form submit handler (renovation), Estimation request demo form, Renovation palette (--forest #1F2A24, --gold #C9A227, --sage), Renovation hero with '6 semaines' badge and trust checks, Notre méthode four-step process and zones desservies, Réalisations project cards (Blainville, Laval), .renovation-motion theme modifier for zv-story, Rénovations Belair demo page (fictitious renovation contractor) (+14 more)

### Community 3 - "Tarifs et formulaire devis"
Cohesion: 0.15
Nodes (17): Currency Switcher, Netlify Form devis, Entretien mensuel (75 $ / mois), Forfait Croissance (2 500 $ CAD), Forfait Depart (750 $ CAD), Forfait Essentiel (1 500 $ CAD), Inline Form Validation and Sending State, Hero Section (+9 more)

### Community 4 - "Démos et accessibilité accueil"
Cohesion: 0.17
Nodes (10): Chez Marguerite (restaurant demo concept), kinds (preview data per business type), Demo Concepts Marquee Reel, Reel Pause/Resume Toggle, render() signature project scroll progress, Renovations Belair (renovation demo concept), request() rAF throttle, Scroll Reveal (zv-reveal progressive enhancement) (+2 more)

### Community 5 - "Démo Chez Marguerite"
Cohesion: 0.27
Nodes (10): Restaurant palette (--brick #7A2E1F, --amber, --cream, Georgia serif), La carte de la semaine (weekly menu), La cheffe section with quote, Chez Marguerite demo page (fictitious Montréal bistro), Demo form submit handler (restaurant), Full-bleed photo hero with editorial motion, Info strip (hours, brunch, address), Table reservation demo form (+2 more)

### Community 6 - "Moteur narratif des démos"
Cohesion: 0.22
Nodes (9): clamp() (renovation), render() scroll story crossfade (renovation), request() rAF throttle (renovation), clamp() (restaurant), schedule() rAF throttle (restaurant), update() story crossfade (restaurant), clamp() (salon), render() scroll story crossfade (salon) (+1 more)

### Community 7 - "Bannière Open Graph"
Cohesion: 0.38
Nodes (7): Brand Palette in OG Image (teal background, sun yellow accents, ink text), Tilted Website Mockup Illustration, CTA Button: Devis gratuit, Headline: Votre entreprise mérite un vrai site web., Open Graph Share Image (og.png), Tagline: Sites vitrines à prix fixe · Canada et international, Zelvora Logo (Z monogram + wordmark)

### Community 8 - "Photo cuisine rénovée"
Cohesion: 0.33
Nodes (6): Reno Cuisine Photo (renovated modern kitchen), Built-in Stainless Wall Ovens, High-Gloss Grey and White Cabinetry, Modern Kitchen Renovation, Pendant and Recessed Lighting, Waterfall Quartz Kitchen Island

### Community 9 - "Photo salle restaurant"
Cohesion: 0.60
Nodes (5): Burgundy Wall with Lit Framed Portraits, Classic Cafe-Brasserie Ambiance, Restaurant Dining Room Photo (resto-salle), Restaurant Demo Mockup Imagery, Striped Armchairs and Round Wooden Tables

### Community 10 - "Photo intérieur salon"
Cohesion: 0.40
Nodes (5): Salon Interior Photo (salon-espace), Bright Modern Salon Ambiance (natural light, wood floor, chandelier), Reception Desk with Staff Member, Hair Care Retail Product Shelves, Row of Black Leather Styling Chairs and Mirrored Stations

### Community 11 - "Logo SVG Zelvora"
Cohesion: 0.40
Nodes (4): Rounded Square Cream Background (#F4EFE2), Teal Deep Brand Color #0A4542, Z Monogram Stroke Path, Zelvora Logo (Z monogram SVG)

### Community 12 - "Photo chef en dressage"
Cohesion: 0.67
Nodes (4): resto-chef.webp (chef plating photo for restaurant demo), Chef Plating Grilled Lobster Dish, Fine Dining Restaurant Imagery, Warm Low-Key Shallow Depth-of-Field Photo Style

### Community 13 - "Photo dessert dressé"
Cohesion: 0.67
Nodes (3): Restaurant Plated Dish Photo, Plated Rhubarb and Strawberry Dessert, Server Presenting Plate

### Community 14 - "Photo brushing salon"
Cohesion: 0.83
Nodes (4): Salon Brushing Photo (hair salon demo image), Blow-Dry / Brushing Hair Service, Hair Salon (small business demo vertical), Stylist Tools: Hair Dryer and Round Brush

### Community 15 - "Photo menuiserie chantier"
Cohesion: 1.00
Nodes (3): reno-chantier.webp (photo de menuiserie pour la démo rénovation), Savoir-faire artisanal en menuiserie (mains traçant au crayon sur une planche de pin, copeaux, ciseau à bois), Imagerie de métier rénovation / chantier (photo d'ambiance chaude, faible profondeur de champ)

### Community 16 - "Photo salle de bain"
Cohesion: 1.00
Nodes (3): Bathroom Renovation (salle de bain), Renovated Bathroom Photo (reno-sdb), Modern Bathroom Finishes (glass walk-in shower, double vanity, matte black fixtures)

### Community 17 - "Photo coloration balayage"
Cohesion: 0.67
Nodes (3): Salon Couleur Demo Photo (balayage hair, back view), Balayage / Ombre Hair Color (dark roots to ash blonde), Hair Salon Demo Mockup Imagery

## Knowledge Gaps
- **52 isolated node(s):** `:root CSS Design Tokens`, `Sticky Header and Main Navigation`, `Services Section`, `Process Steps (Demarche)`, `Why Zelvora Section` (+47 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 66 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Netlify Form devis` connect `Tarifs et formulaire devis` to `Règles projet et SEO`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Merci Form Confirmation Page` (e.g. with `404 Page introuvable` and `Visual Identity (teal, sun, ink, mint, mist; Bricolage Grotesque + Figtree)`) actually correct?**
  _`Merci Form Confirmation Page` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `:root CSS Design Tokens`, `Sticky Header and Main Navigation`, `Services Section` to the rest of the system?**
  _52 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Agent Althy 1 et brief KINGFISHER` be split into smaller, more focused modules?**
  _Cohesion score 0.08866995073891626 - nodes in this community are weakly interconnected._
- **Why does `Merci Form Confirmation Page` connect `Règles projet et SEO` to `Tarifs et formulaire devis`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `Règles projet et SEO` be split into smaller, more focused modules?**
  _Cohesion score 0.10507246376811594 - nodes in this community are weakly interconnected._
- **Why does `Business Preview Switcher (chip click handler)` connect `Tarifs et formulaire devis` to `Démos et accessibilité accueil`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._