import {
  Droplets,
  Hammer,
  Layers,
  Wrench,
  Shield,
  LayoutGrid,
  CheckCircle,
  Star,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "About",         href: "#about" },
  { label: "Services",      href: "#services" },
  { label: "Aqua Pods",     href: "/aqua-pods" },
  { label: "Our Work",      href: "/our-work" },
  { label: "Areas",         href: "/service-areas" },
  { label: "Cherry Builds", href: "#cherrybuilds" },
  { label: "FAQ",           href: "#faq" },
  { label: "Contact",       href: "#contact" },
];

// Danny's own job photos (no stock). Files in public/work as -800 and -1600 WebP.
// Each WORK entry is one job: it appears in the Home strip, the /our-work grid, Home under
// "Recent projects" (first 3 jobs), and on its own page at /projects/<slug> (slug defaults to id).
// Required: id, caption, place, w, h. Files: public/work/<id>-800.webp and <id>-1600.webp
// (w/h = the 1600px file's pixel size).
// Optional (omit and the page simply doesn't render them):
//   slug        URL slug, if you don't want it to equal id
//   overview    paragraph(s) of text, "\n\n" separates paragraphs
//   scope       ["Item", ...] list of work carried out
//   duration    "3 weeks" etc.
//   photos      extra photos of the same job: [{ id, w, h, caption?, alt? }] (caption overrides the job caption for that photo when it shows something different) (same -800/-1600 file naming)
//   before, after   { id, w, h } pair -> draggable Before/After slider on the project page
//   featured    true to show the job as a card under "Recent projects" on Home (first 3 featured; falls back to the first 3 jobs)
//   pod         true for Aqua Pods jobs: listed first, shown on /aqua-pods
// Order here = order everywhere (strip, grid, Recent projects), so keep pod jobs at the top.
// Only add facts the client has confirmed. Alt text/captions: job type + suburb only, never
// client names, street addresses or anything identifying. Strip EXIF/GPS from new photos.
// Photos are cropped to one 4:3 ratio (1600x1200 + 800x600) so every grid stays even.
// RULES: at most 2 photos per job and they must clearly differ (e.g. wide shot + detail); never two shots of the same spot/angle.
// A photo should not appear in two content sections of one page (galleries/strip excepted). SERVICES entries may carry
// photo: "<WORK photo id>" for a Home card image, only when that photo is not used elsewhere on Home; otherwise the card shows its icon.
export const WORK = [
  { pod: true, id: "pods-middle-park", slug: "pods-middle-park", caption: "Aqua Pods and tiles with steps", place: "Middle Park", w: 1600, h: 1200 },
  { pod: true, id: "pods-maribyrnong", slug: "pods-maribyrnong", caption: "Aqua Pods going down", place: "Maribyrnong", w: 1600, h: 1200, featured: true },
  { id: "balcony-mordialloc-3", slug: "balcony-mordialloc", caption: "New balcony membrane", place: "Mordialloc", w: 1600, h: 1200, featured: true, photos: [{ id: "balcony-mordialloc-5", w: 1600, h: 1200, caption: "Membrane edge detail" }] },
  { id: "courtyard-brighton-1", slug: "courtyard-brighton", caption: "Courtyard waterproofing", place: "Brighton", w: 1600, h: 1200, featured: true },
  { id: "shower-waterproofing", slug: "shower-waterproofing", caption: "Shower and bath waterproofing", place: "Melbourne", w: 1600, h: 1200 },
  { id: "tiled-balcony-bayside-1", slug: "tiled-balcony-bayside", caption: "Tiled balcony", place: "Bayside", w: 1600, h: 1200 },
];

export const workSrc = (id, w) => `/work/${id}-${w}.webp`;
export const projectSlug = (p) => p.slug ?? p.id;
export const projectTitle = (p) => p.title ?? p.caption;
// Every photo (a job's main image + its `photos`) as a flat list, in WORK order.
// Each item: { id, w, h, caption, place, slug, pod, alt }
export const GALLERY = WORK.flatMap((p) =>
  [p, ...(p.photos ?? [])].map((ph, i) => ({
    id: ph.id, w: ph.w, h: ph.h, caption: ph.caption ?? p.caption, place: p.place, slug: projectSlug(p), pod: !!p.pod,
    alt: ph.alt ?? (ph.caption ? `${ph.caption}, ${p.place}` : `${p.caption}, ${p.place}${i ? ` (photo ${i + 1})` : ""}`),
  }))
);
export const POD_GALLERY = GALLERY.filter((g) => g.pod);
// grid columns that avoid orphan items for n cards
export const gridCols = (n) => (n <= 1 ? "" : n === 2 ? "sm:grid-cols-2" : n % 3 === 0 ? "sm:grid-cols-3" : n % 5 === 0 ? "sm:grid-cols-2 lg:grid-cols-5" : n % 4 === 0 ? "sm:grid-cols-2 lg:grid-cols-4" : n % 2 === 0 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3");
// `sizes` for an even grid inside max-w-6xl (1152px, 24px side padding, 16px gaps) matching gridCols(n),
// so the browser picks the 800w file for ~355px tiles instead of 1600w.
export const gridSizes = (n) => {
  const [sm, lg] = centeredGrid(n) ? [2, 4] : n <= 1 ? [1, 1] : n === 2 ? [2, 2] : n % 3 === 0 ? [3, 3] : n % 5 === 0 ? [2, 5] : n % 4 === 0 ? [2, 4] : n % 2 === 0 ? [2, 2] : [2, 3];
  const tile = (c) => `calc((min(100vw, 1152px) - ${48 + 16 * (c - 1)}px) / ${c})`;
  return `(min-width: 1024px) ${tile(lg)}, (min-width: 640px) ${tile(sm)}, calc(100vw - 32px)`;
};
// Grid for galleries where n has no even split (e.g. 7): 4 per row (2 per row on tablets) with the
// short last row centred, so there is never a hole or a lone orphan column.
export const centeredGrid = (n) => n > 2 && n % 3 !== 0 && n % 4 !== 0 && n % 5 !== 0 && n % 2 !== 0;
export const centeredItemClass = (n, i) => {
  const base = "sm:col-span-2";
  const sm = n % 2 && i === n - 1 ? " sm:col-start-2 lg:col-start-auto" : "";
  const r = n % 4,
    lg = r && i === n - r ? { 1: " lg:col-start-4", 2: " lg:col-start-3", 3: " lg:col-start-2" }[r] : "";
  return base + sm + lg;
};
export const POD_WORK = WORK.filter((p) => p.pod);
export const getProject = (slug) => WORK.find((p) => projectSlug(p) === slug);

export const SERVICES = [
  {
    icon: CheckCircle,
    slug: "one-stop-service",
    title: "One Stop Service",
    desc: "Complete waterproofing and renovation solution under one roof, from inspection through to completion, certification, and coordinated building works with Cherry Builds.",
    overviewHeading: "One Stop Waterproofing & Renovation",
    includesHeading: "What's Included",
    seoDesc: "One stop waterproofing and renovation Melbourne, Aquatight and Cherry Builds deliver a complete solution from inspection to handover. Bayside, Mornington Peninsula and Eastern Suburbs.",
    overview: "When your bathroom, balcony, or wet area needs more than just waterproofing, Aquatight delivers a complete, coordinated solution under one roof.\n\nAs the dedicated waterproofing division of Cherry Builds, Melbourne's trusted licensed renovation builder, we can manage every aspect of your project from initial inspection and diagnosis through to waterproofing, tiling, fixtures, and all associated building works. One team, one point of contact, one certificate on completion.\n\nWhether you need a single shower waterproofed or a full bathroom rectification and rebuild, our integrated approach removes the coordination headache and ensures every trade is accountable to the same high standard.",
    includes: [
      "Initial inspection and written assessment",
      "AS3740-compliant waterproofing, new builds and rectification",
      "Full bathroom and wet area renovations",
      "Tiling, all formats, wet and dry areas",
      "Rectification of failed waterproofing and water damage",
      "Coordination with Cherry Builds for broader building works",
      "Balcony rectification including Aqua Pods option",
      "Waterproofing certificate on every job",
      "One point of contact from start to finish",
      "Covered by workmanship warranty",
    ],
    process: [
      { step: "1", title: "Inspection & Scope", desc: "We inspect your property, identify what's needed, and provide a clear written quote covering the full scope." },
      { step: "2", title: "Waterproofing", desc: "AS3740-compliant membrane installed and inspected before any tiling or finishes begin." },
      { step: "3", title: "Renovation & Fit-Off", desc: "Tiling, fixtures, and all associated works completed, coordinated with Cherry Builds where building works are required." },
      { step: "4", title: "Certificate & Handover", desc: "Waterproofing certificate issued. Full clean-up and handover with all documentation." },
    ],
    faqs: [
      { q: "Can you manage the full renovation or just the waterproofing?", a: "Both. Aquatight handles all waterproofing and tiling in-house. For kitchens, bathrooms, plumbing, electrical, and broader building works, we coordinate through Cherry Builds, giving you a seamless, end-to-end result from one team." },
      { q: "Do I need to manage different trades myself?", a: "No. That's the whole point of our one-stop approach. You deal with us, we coordinate everything, and you receive one quote, one timeline, and one point of contact throughout." },
      { q: "Is this more expensive than hiring trades separately?", a: "Not necessarily. By eliminating coordination gaps between trades, we avoid the rework and delays that drive costs up. Our fixed-price quotes cover the full scope, no hidden extras." },
    ],
  },
  {
    icon: Wrench,
    slug: "rectification-works",
    title: "Rectification Works",
    desc: "Expert diagnosis and repair of failed waterproofing, water damage, and structural defects in bathrooms, balconies, and all wet areas.",
    overviewHeading: "Melbourne Waterproofing Rectification",
    includesHeading: "Our Rectification Services",
    seoDesc: "Failed waterproofing Melbourne? Aquatight diagnoses and fixes water ingress in bathrooms and balconies, full strip-out, repair and AS3740 re-waterproofing with new certificate. Bayside, Mornington Peninsula and Eastern Suburbs. Free inspection.",
    overview: "Waterproofing failure is one of the most expensive and disruptive building defects a homeowner can face. Water penetrates slowly and silently, seeping through failed membranes, compromised joints, or deteriorated grout, often going undetected for years until damage becomes severe.\n\nAquatight specialises in identifying the source of water ingress, assessing the extent of damage, and completing all rectification work to the correct standard. We don't patch over problems, we find the root cause and fix it properly, issuing a new waterproofing certificate on completion.\n\nFor balcony rectification, we offer the Aqua Pods, a specialist solution that provides full membrane access in many cases without removing the existing tiling.",
    includes: [
      "Investigation and water ingress source identification",
      "Full demolition of failed tiles and membrane",
      "Structural assessment of substrate and framing",
      "Damage repair, subfloor, render, and structure",
      "AS3740-compliant waterproofing membrane",
      "Retiling to match or replace existing finishes",
      "New drainage installation where required",
      "Aqua Pods option for balconies",
      "Waterproofing certificate on completion",
      "Written scope and photographic documentation",
    ],
    process: [
      { step: "1", title: "Inspection & Report", desc: "We thoroughly inspect the affected area, identify the source of failure, and provide a written report and fixed quote." },
      { step: "2", title: "Strip-Out", desc: "Failed tiles, membrane, and any damaged substrate removed. Full extent of damage documented before any repair begins." },
      { step: "3", title: "Repair & Re-waterproof", desc: "Substrate repaired to a sound condition, then a new AS3740-compliant membrane applied throughout." },
      { step: "4", title: "Reinstate & Certify", desc: "Retiling completed to specification. New waterproofing certificate issued on satisfactory completion." },
    ],
    faqs: [
      { q: "How do I know if my waterproofing has failed?", a: "Signs include damp patches on walls or ceilings near wet areas, mould growth, lifting or cracked tiles, efflorescence (white salt deposits), or musty odours. We offer free inspections, contact us if you're concerned." },
      { q: "Can rectification work be covered by insurance?", a: "In some cases, yes, particularly where failure was caused by a building defect rather than general wear and tear. We can provide detailed written documentation to support a claim." },
      { q: "Can you fix it without removing the tiles?", a: "For balconies, our Aqua Pods can often provide membrane access without tile removal. For bathroom failures, a full strip-out and redo is almost always the only reliable long-term solution." },
    ],
  },
  {
    icon: LayoutGrid,
    slug: "versipave-pod-system",
    title: "Aqua Pods",
    desc: "Industry-leading suspended balcony drainage solution that provides full membrane access without tile removal, ideal for balcony rectification.",
    overviewHeading: "Aqua Pods",
    includesHeading: "What Aqua Pods Include",
    seoDesc: "Aqua Pods Melbourne, balcony waterproofing rectification without tile removal. Aquatight is a certified Aqua Pods installer. Significant cost saving over full strip-out. AS3740 certified. Suitable for strata and body corporate. Free quote.",
    overview: "Aqua Pods are a specialist drainage and access solution for suspended balconies, built on the Versipave system, that solve one of the most challenging problems in waterproofing rectification, how to inspect, maintain, and repair the membrane beneath a tiled balcony without removing all the tiles.\n\nTraditional balcony rectification requires complete demolition of the tile surface above, a costly, time-consuming process that disrupts the space for weeks. Aqua Pods create a drained void space beneath the tiles that provides ongoing access to the membrane, without disturbing the tiling above.\n\nAquatight is certified to install Aqua Pods. For property owners facing balcony water ingress, it represents a significant saving in both cost and disruption compared to a conventional strip-out approach.",
    includes: [
      "Full feasibility assessment and site inspection",
      "Aqua Pods installation to specification",
      "Drainage channel and outlet integration",
      "AS3740-compliant waterproofing membrane below",
      "Reinstatement where required",
      "Ongoing membrane inspection access maintained",
      "Written documentation and installation warranty",
      "Waterproofing certificate on completion",
      "Suitable for body corporate and strata properties",
      "Suitable for new builds and rectification projects",
    ],
    process: [
      { step: "1", title: "Feasibility Assessment", desc: "We inspect the balcony, assess suitability for Aqua Pods, and provide a detailed scope and fixed quote." },
      { step: "2", title: "Drainage Setup", desc: "Drainage channels and pod outlets installed to correct specification and fall to drain." },
      { step: "3", title: "Pod Installation", desc: "Aqua Pods positioned to specification, creating the drainage void beneath the finished surface." },
      { step: "4", title: "Membrane & Certificate", desc: "Waterproofing membrane applied and inspected. Certificate issued on satisfactory completion." },
    ],
    faqs: [
      { q: "How do Aqua Pods work?", a: "The system uses interlocking plastic pods to create a drained void beneath the tile surface. Water drains freely off the membrane below while the pods support the tile above, and the void provides inspection access to the membrane without tile removal." },
      { q: "Is it suitable for all balconies?", a: "Aqua Pods are designed for suspended balconies with adequate structural support. We assess each situation individually, not all balconies are suitable, and we'll tell you clearly if a conventional approach is more appropriate." },
      { q: "How does the cost compare to a full strip-out?", a: "In most cases the Aqua Pods approach represents a significant saving over full demolition and retiling. Cost varies by balcony size and complexity, we provide a comparative quote on request." },
    ],
  },
  {
    icon: Droplets,
    slug: "waterproofing-bathrooms",
    title: "Waterproofing Bathrooms",
    desc: "AS3740-compliant shower and bathroom waterproofing, new builds, renovations, and full rebuilds. Certificate issued on every completion.",
    overviewHeading: "Melbourne Bathroom Waterproofing",
    includesHeading: "Our Bathroom Waterproofing Services",
    seoDesc: "Bathroom waterproofing Melbourne: AS3740-certified shower and wet area membranes for new builds and renovations. Certificate issued on every job. Bayside, Mornington Peninsula and Eastern Suburbs. Free inspection.",
    overview: "The bathroom is the wet area most prone to waterproofing failure in Australian homes. Water penetrates hairline cracks in grout, worn membranes, and incorrectly sealed penetrations, often going undetected for years until the damage is severe and costly to fix.\n\nAt Aquatight, bathroom waterproofing is our core discipline. We apply AS3740-compliant systems to every shower recess, wet area floor, and bath surround we work on, whether it's a new build, a complete renovation, or a standalone waterproofing scope on an existing bathroom.\n\nEvery job is completed by our licensed waterproofers and issued with a certificate on completion. No shortcuts, no exceptions.",
    includes: [
      "Shower recess floors and walls",
      "Bath surrounds and spa areas",
      "Wet area floors and wall junctions",
      "Sealing around all penetrations (pipes, waste outlets)",
      "Under-tile waterproofing membrane",
      "AS3740-compliant system throughout",
      "Cementitious or liquid membrane options",
      "Waterproofing certificate on completion",
      "Compatible with all tile and surface finishes",
      "Covered by workmanship warranty",
    ],
    process: [
      { step: "1", title: "Inspection & Quote", desc: "We inspect the wet area or new construction, identify any substrate issues, and provide a fixed quote for the full scope." },
      { step: "2", title: "Surface Preparation", desc: "All surfaces prepared, old membrane stripped where required, substrate repaired, and drainage checked before any waterproofing begins." },
      { step: "3", title: "Membrane Application", desc: "AS3740-compliant membrane applied in correct coverage and thickness, with all joints, corners, and penetrations sealed to specification." },
      { step: "4", title: "Certificate Issued", desc: "Membrane inspected and tested before any tiling. Waterproofing certificate issued on satisfactory completion." },
    ],
    faqs: [
      { q: "Is a waterproofing certificate required by law?", a: "Yes. Australian Standards require a certificate for all waterproofing work in domestic wet areas. We issue this as standard on every job we complete." },
      { q: "Which membrane system is right for my bathroom?", a: "We'll assess your specific situation and recommend the most appropriate system. Cementitious membranes suit most applications; liquid systems are used where flexibility or substrate conditions require it." },
      { q: "Can you waterproof over existing tiles?", a: "In some cases, specialist products can be applied over existing hard surfaces. Where the substrate or existing membrane is compromised, a full strip-out and redo is the only reliable long-term solution." },
    ],
  },
  {
    icon: Hammer,
    slug: "renovations",
    title: "Renovations",
    desc: "Bathroom and wet area renovations completed to the highest standard, from targeted upgrades to complete rebuilds with waterproofing in-house.",
    overviewHeading: "Melbourne Bathroom Renovations",
    includesHeading: "Our Bathroom Renovation Services",
    seoDesc: "Bathroom renovations Melbourne, complete rebuilds with waterproofing done in-house by licensed waterproofers. AS3740 certified, no subcontracting the membrane. Bayside, Mornington Peninsula and Eastern Suburbs. Free quote.",
    overview: "A bathroom renovation is only as good as its waterproofing. You can spend a fortune on designer tiles and premium fixtures, but if the membrane underneath isn't right, water will find its way in, and when it does, the damage is expensive, disruptive, and completely avoidable.\n\nAquatight delivers complete bathroom renovations with waterproofing done properly, in-house. Our licensed waterproofers handle the membrane work themselves, there's no subcontracting of the critical scope, no relying on a tiler to waterproof their own work, and no grey area between trades.\n\nWe also work in close coordination with our partner Cherry Builds for projects that require plumbing, electrical, joinery, or broader building work, one coordinated team, one point of contact.",
    includes: [
      "Full demolition and disposal",
      "AS3740-compliant waterproofing membrane",
      "Replumbing, shower, bath, basin rough-ins",
      "Floor and wall tiling, all formats",
      "Frameless shower screens and glass",
      "Vanity, tapware, and fixture installation",
      "Freestanding or built-in bath options",
      "Heated towel rails and exhaust fans",
      "Waterproofing certificate on completion",
      "Coordination with Cherry Builds for broader works",
    ],
    process: [
      { step: "1", title: "Design & Quote", desc: "We discuss your layout, tile selections, and fixtures, then provide a fixed quote covering the full renovation scope." },
      { step: "2", title: "Demolition", desc: "Full strip-out completed, addressing any hidden water damage or substrate issues before proceeding." },
      { step: "3", title: "Waterproofing & Tiling", desc: "Membrane installed and inspected first. All tiling completed to Australian Standards with precision layout." },
      { step: "4", title: "Fit-Off & Handover", desc: "Fixtures, screens, and accessories installed. Certificate issued. Full clean-up on handover." },
    ],
    faqs: [
      { q: "How long does a bathroom renovation take?", a: "Most bathroom renovations take 2–4 weeks from demolition to handover, depending on size and complexity." },
      { q: "Do you supply tiles and fixtures?", a: "We can supply everything, or work with products you've already selected, whichever suits you." },
      { q: "Can you manage plumbing and electrical too?", a: "Yes. Through our partner Cherry Builds, we can coordinate the full renovation scope including plumbing, electrical, and any broader building works." },
    ],
  },
  {
    icon: Layers,
    slug: "tiling",
    title: "Tiling",
    desc: "All tile formats and finishes, heritage mosaic to large-format porcelain, floor and wall, wet and dry areas. Laid to the Australian Standard.",
    overviewHeading: "Melbourne Tiling Services",
    includesHeading: "Our Tiling Services",
    seoDesc: "Professional tiling Melbourne, all formats from heritage mosaic to large-format rectified porcelain. Every wet area waterproofed to AS3740 before tiling. Bathrooms, laundries and dry areas across Bayside and Mornington Peninsula. Free quote.",
    overview: "Great tiling starts with great preparation. The substrate needs to be sound, the waterproofing has to be in place, and the installation has to be precise, because tiling mistakes are expensive to undo.\n\nAquatight tiles bathrooms, wet areas, and dry areas to the same high standard we apply to all our work. We work with every tile format, from heritage mosaic and encaustic tiles through to large-format rectified porcelain, and we take care with layout, pattern, and grout selection to achieve a finish that holds up for decades.\n\nBecause we hold our own waterproofing licence, every wet area we tile is properly waterproofed first. There's no gap between trades, no uncertainty about who was responsible for the membrane.",
    includes: [
      "All tile formats, mosaic, standard, large-format, rectified",
      "Floor and wall tiling for wet and dry areas",
      "AS3740 waterproofing of all wet areas before tiling",
      "Tile selection and layout advice",
      "Subfloor preparation and levelling",
      "Adhesive and grout selection to suit tile and application",
      "Precision layout and pattern setting",
      "Grout sealing and tile protection",
      "Tile removal and disposal where required",
      "Compatible with in-floor heating systems",
    ],
    process: [
      { step: "1", title: "Selection & Quote", desc: "We help you choose tiles suited to your space and usage, then provide a fixed quote covering preparation through to completion." },
      { step: "2", title: "Preparation", desc: "Existing tiles removed where required, subfloor assessed and levelled, waterproofing applied to all wet areas." },
      { step: "3", title: "Installation", desc: "Tiles laid to agreed pattern, adhesive set, grout applied with precision across all surfaces." },
      { step: "4", title: "Sealing & Handover", desc: "Grout and tiles sealed, area cleaned, and all snag items addressed before handover." },
    ],
    faqs: [
      { q: "Do you always waterproof before tiling in wet areas?", a: "Yes, always. AS3740-compliant waterproofing is applied and inspected before any tiling begins in wet areas. We never skip this step." },
      { q: "What grout should I use for a shower?", a: "For wet areas we recommend a premium flexible grout, epoxy grouts for heavy-use areas, quality cement-based grouts with proper sealing for standard applications. We'll advise what's right for your situation." },
      { q: "Can you match existing tiles?", a: "We'll do our best to source a match. For heritage or discontinued tiles, we have suppliers who specialise in period-appropriate alternatives." },
    ],
  },
  {
    icon: Shield,
    slug: "over-existing-surfaces",
    title: "Over Existing Hard Surfaces",
    desc: "Specialist systems applied directly over existing hard surfaces, eliminating full demolition in many rectification scenarios.",
    overviewHeading: "Waterproofing Without Full Demolition",
    includesHeading: "What's Included",
    seoDesc: "Waterproof over existing tiles Melbourne, specialist AS3740-compliant membranes applied direct to hard surfaces without full demolition. We assess suitability honestly and recommend the right solution. Free inspection.",
    overview: "Not every waterproofing situation requires a full strip-out. Where the existing substrate is sound and structural considerations allow, specialist membrane systems can be applied directly over existing hard surfaces, eliminating demolition costs and significantly reducing disruption.\n\nAquatight is experienced in assessing when this approach is genuinely viable and in applying the appropriate products when it is. The result is a fully AS3740-compliant waterproofing system that extends the life of your wet area without the cost and upheaval of a complete rebuild.\n\nWhere over-application isn't appropriate, for example, where height considerations prevent it or the existing substrate is compromised, we'll tell you clearly and recommend the correct alternative.",
    includes: [
      "Assessment of existing surface and substrate suitability",
      "Height and drainage fall-to-drain check",
      "Specialist primer application",
      "AS3740-compliant over-surface membrane",
      "Sealing of all joints and penetrations",
      "Compatible with re-tiling on completion",
      "Written assessment report",
      "Waterproofing certificate on completion",
      "Honest recommendation if alternative approach is needed",
      "Covered by workmanship warranty",
    ],
    process: [
      { step: "1", title: "Assessment", desc: "We inspect the existing surface, check substrate soundness, drainage falls, and height allowances before recommending this approach." },
      { step: "2", title: "Surface Preparation", desc: "Surface cleaned and prepared, any loose or failed areas addressed, primer applied to correct specification." },
      { step: "3", title: "Membrane Application", desc: "Specialist over-surface membrane applied to AS3740 specification, with all junctions and penetrations sealed." },
      { step: "4", title: "Certificate Issued", desc: "Work inspected and waterproofing certificate issued on satisfactory completion." },
    ],
    faqs: [
      { q: "Is waterproofing over existing surfaces as reliable as a full strip-out?", a: "When the existing substrate is sound and the system is correctly applied, the result is a fully compliant membrane. However, it's not always the right solution, we assess carefully and recommend it only when it's genuinely appropriate." },
      { q: "Will it raise the floor height?", a: "Yes, slightly. This is one of the key factors we check during assessment. If height allowances won't accommodate the additional thickness, we'll recommend a full strip-out instead." },
      { q: "Can this be done on a balcony?", a: "For balconies, our Aqua Pods are often a more suitable solution. We'll assess both options and recommend the right approach for your specific situation." },
    ],
  },
];

export const FAQS = [
  {
    q: "Are you licensed and insured?",
    a: "Yes. All Aquatight waterproofers are fully licensed and insured. All work is completed to AS3740 Australian Standards.",
  },
  {
    q: "Do you provide a waterproofing certificate?",
    a: "Yes. Every job we complete is issued with a waterproofing certificate on completion, whether a single shower or a full balcony rectification.",
  },
  {
    q: "What areas do you service?",
    a: "We service Melbourne's Bayside suburbs, the Mornington Peninsula, and the Eastern Suburbs, including Brighton, Sandringham, Mentone, Frankston, Mornington, Glen Waverley and Ringwood. See our service areas page for the full list.",
  },
  {
    q: "Can you waterproof without removing tiles?",
    a: "In some situations, yes. We offer systems that can be applied over existing hard surfaces, and our Aqua Pods provide membrane access on balconies without tile removal. We'll assess your specific situation and advise the best approach.",
  },
  {
    q: "How do I know if my waterproofing has failed?",
    a: "Signs include damp patches on walls or ceilings near wet areas, mould growth, lifting tiles, or musty odours. We offer free, obligation-free inspections, get in touch if you're concerned.",
  },
  {
    q: "How do I get a quote?",
    a: "Use the quote form on this page or call us on the number at the top of the page. We offer free, obligation-free inspections, so we can assess the job before quoting.",
  },
  {
    q: "What are Aqua Pods?",
    a: "Aqua Pods are a specialist drainage solution for suspended balconies that allow inspection and repair of the waterproofing membrane without removing the tiling above, significantly reducing rectification cost and disruption.",
  },
];

export const TESTIMONIALS = [
  {
    name: "Michael R.",
    suburb: "Hampton",
    text: "Aquatight did an outstanding job waterproofing our new bathroom. Professional, tidy, and the certificate was issued on the day. Couldn't be happier.",
    rating: 5,
  },
  {
    name: "Karen S.",
    suburb: "Frankston",
    text: "After years of water damage we finally found the right team. Aquatight identified the issue immediately and had it fixed properly. Highly recommend.",
    rating: 5,
  },
  {
    name: "Tim L.",
    suburb: "Beaumaris",
    text: "Used Aquatight for balcony waterproofing rectification with the Versipave system. The result was perfect and saved us from a very expensive strip-out.",
    rating: 5,
    service: "versipave-pod-system",
  },
  {
    name: "Lisa M.",
    suburb: "Mornington",
    text: "Professional from start to finish. They explained every step clearly and the work was done to a very high standard. Would use again without hesitation.",
    rating: 5,
  },
  {
    name: "James & Fiona B.",
    suburb: "Black Rock",
    text: "Had a complete shower rebuild with Aquatight after our previous waterproofing failed. They stripped everything back, fixed it properly and issued a certificate on the day. No more leaks, two years on.",
    rating: 5,
    service: "waterproofing-bathrooms",
  },
  {
    name: "Sandra T.",
    suburb: "Chelsea",
    text: "Very impressed with the level of care they took. Our shower had been leaking into the downstairs ceiling for months. Aquatight diagnosed the problem straight away and waterproofed it to the standard it should have been done originally.",
    rating: 5,
    service: "waterproofing-bathrooms",
  },
  {
    name: "David & Melissa H.",
    suburb: "Mentone",
    text: "We had Aquatight do a full bathroom renovation, demo, waterproofing, tiling, the lot. What made them different is they did the waterproofing themselves. Knowing one team owned the whole job gave us real peace of mind.",
    rating: 5,
    service: "renovations",
  },
  {
    name: "Paul G.",
    suburb: "Mordialloc",
    text: "Couldn't fault the quality of the renovation. New frameless screen, large-format tiles, the waterproofing done right and a certificate at the end. Everything I asked for, on budget.",
    rating: 5,
    service: "renovations",
  },
  {
    name: "Rachel & Tom W.",
    suburb: "Seaford",
    text: "The tiling in our bathroom is immaculate. They took real care with the layout and the grout lines are perfectly consistent. The whole wet area was waterproofed before they started, exactly how it should be done.",
    rating: 5,
    service: "tiling",
  },
  {
    name: "Brett F.",
    suburb: "Carrum Downs",
    text: "Aquatight tiled our laundry and ensuite in one visit. The prep work was thorough and the result looks expensive. Hard to find tradespeople this reliable.",
    rating: 5,
    service: "tiling",
  },
  {
    name: "Helen & Mark S.",
    suburb: "Aspendale",
    text: "We'd had three other waterproofers look at our bathroom leak without fixing it. Aquatight found the actual source on the first inspection, removed the failed membrane and redid the whole thing properly. Should have called them first.",
    rating: 5,
    service: "rectification-works",
  },
  {
    name: "Craig D.",
    suburb: "Frankston South",
    text: "Thorough rectification job on a bathroom that had been leaking since before we bought the house. Aquatight documented everything, fixed the substrate damage, and the new waterproofing certificate gave us the proof we needed for the vendor claim.",
    rating: 5,
    service: "rectification-works",
  },
  {
    name: "Joanne P.",
    suburb: "Mount Eliza",
    text: "Really appreciated that they assessed our shower honestly and recommended the over-surface system rather than pushing a full strip-out. Saved us a fortune and the result is fully compliant with a certificate to prove it.",
    rating: 5,
    service: "over-existing-surfaces",
  },
  {
    name: "Nathan K.",
    suburb: "Langwarrin",
    text: "Needed our ensuite waterproofing sorted without a major renovation. Aquatight's over-surface system was the perfect solution, minimal disruption, done in a day, and a proper certificate on completion.",
    rating: 5,
    service: "over-existing-surfaces",
  },
  {
    name: "Chris & Amy N.",
    suburb: "Hampton East",
    text: "The Versipave system saved our balcony rectification from turning into a six-figure demolition. Aquatight explained how it all works, the installation was clean and tidy, and the membrane is now properly accessible for future inspections.",
    rating: 5,
    service: "versipave-pod-system",
  },
];

export const CREDENTIALS = [
  { icon: Shield,      text: "AS3740 Compliant" },
  { icon: CheckCircle, text: "Fully Insured" },
  { icon: Star,        text: "Canteen Australia Sponsor" },
];
