import { assetUrl } from "../lib/asset";

export type WorkCategory =
  | "All"
  | "Logos & Identity"
  | "Packaging & Labels"
  | "Print & Editorial"
  | "Posters & Social"
  | "Certificates";

export interface PortfolioWork {
  id: string;
  index: string;
  title: string;
  client: string;
  category: Exclude<WorkCategory, "All">;
  year: string;
  location: string;
  image: string;
  surface: "paper" | "dark";
  fit: "contain" | "cover";
  layout: "featured" | "standard";
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  outcome: string;
  palette: [string, string, string];
}

export const STUDIO_ATELIER_IMAGE = assetUrl(
  "/assets/studio-atelier.jpg"
);

const RAW_PORTFOLIO_WORKS: PortfolioWork[] = [
  // =========================================================================
  // 01–07 · LOGOS & IDENTITY
  // =========================================================================
  {
    id: "albatross-logo",
    index: "01",
    title: "Albatross Logomark",
    client: "Albatross International",
    category: "Logos & Identity",
    year: "2025",
    location: "Dhaka, Bangladesh",
    image: "/assets/works/albatross-logo.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "Minimalist continuous-line soaring albatross monogram paired with wide-tracked geometric sans wordmark.",
    challenge:
      "Distill global reach, agility, and effortless flight into a single-weight emblem scalable from embossed stationery to bold signage.",
    solution:
      "Constructed a fluid black stroke silhouette capturing outstretched wings in motion, balanced above crisp letter-spaced capitals.",
    deliverables: ["Primary Logomark", "Monochrome Wordmark", "Brand Geometry"],
    outcome: "Adopted as the flagship corporate emblem across print and executive collateral.",
    palette: ["#111111", "#F5F5F4", "#8C1D18"],
  },
  {
    id: "albatross-letterhead",
    index: "02",
    title: "Albatross Corporate Letterhead",
    client: "Albatross International",
    category: "Logos & Identity",
    year: "2025",
    location: "Dhaka, Bangladesh",
    image: "/assets/works/albatross-letterhead.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "Formal A4 corporate stationery integrating the soaring Albatross mark, centered watermark seal, and crimson executive header.",
    challenge:
      "Create an authoritative correspondence layout with generous writing space while reinforcing brand identity on every printed page.",
    solution:
      "Anchored the emblem top-left opposite right-aligned Dhaka address details in deep burgundy serif, with a subtle 5% opacity watermark centered on clean stock.",
    deliverables: ["A4 Letterhead Layout", "Watermark Treatment", "Print-Ready PDF"],
    outcome: "Standardized across all formal client and international partner communications.",
    palette: ["#8C1D18", "#18181B", "#FAF9F6"],
  },
  {
    id: "nuren-logo",
    index: "03",
    title: "Nuren Brand Wordmark",
    client: "Nuren Clinical Skincare",
    category: "Logos & Identity",
    year: "2025",
    location: "Dhaka, Bangladesh",
    image: "/assets/works/nuren-logo.jpeg",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "Refined high-contrast lowercase serif logotype paired with wide-spaced 'SCIENCE, ILLUMINATED' positioning line.",
    challenge:
      "Bridge clinical dermatological trust with serene luxury skincare restraint without leaning on medical clichés.",
    solution:
      "Selected delicate flared serif proportions set on warm mineral grey, offering a calm, trustworthy presence across glass and matte bottles.",
    deliverables: ["Primary Wordmark", "Tagline Lockup", "Color Specification"],
    outcome: "Forms the cornerstone of Nuren's full clinical skincare packaging line.",
    palette: ["#2E2E2D", "#ECECE9", "#B98B68"],
  },
  {
    id: "deshi-drops-logo",
    index: "04",
    title: "Deshi Drops Identity Mark",
    client: "Deshi Drops",
    category: "Logos & Identity",
    year: "2025",
    location: "Dhaka, Bangladesh",
    image: "/assets/works/deshi-drops-logo.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "Hydration brand logotype weaving a sculpted water droplet, flowing current, and botanical leaf accent into editorial serif letterforms.",
    challenge:
      "Express natural purity and refreshing local character in a mark legible both on translucent bottle wraps and digital storefronts.",
    solution:
      "Integrated a glossy azure water drop directly into the 'O' of Drops and crowned the 'i' with a fresh forest leaf above the 'Pure · Natural · Refreshing' rule.",
    deliverables: ["Brand Logotype", "Droplet Icon", "Tagline Lockup"],
    outcome: "Rolled out across standard and custom-edition bottled hydration runs.",
    palette: ["#0C4A7E", "#2D4A22", "#F8FAFC"],
  },
  {
    id: "moot-logo",
    index: "05",
    title: "Moot Court Society Emblem",
    client: "Moot Court Society",
    category: "Logos & Identity",
    year: "2024",
    location: "Dhaka, Bangladesh",
    image: "/assets/works/moot-logo.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "High-contrast chiaroscuro Lady Justice emblem balancing sharp woodcut-inspired silhouettes with the scales of equity.",
    challenge:
      "Adapt classic legal iconography into a clear, memorable crest for tournament apparel, podium banners, and official seals.",
    solution:
      "Carved bold negative space lighting across the blindfolded profile beneath a sweeping overhead balance beam in pure monochrome ink.",
    deliverables: ["Society Crest", "Vector Cutout Emblem", "Competition Identity"],
    outcome: "Used as the signature visual badge for inter-university moot competitions.",
    palette: ["#09090B", "#F4F1EA", "#52525B"],
  },
  {
    id: "aurobindo-logo",
    index: "06",
    title: "Aurobindo Bengali Logotype",
    client: "Aurobindo",
    category: "Logos & Identity",
    year: "2024",
    location: "Dhaka, Bangladesh",
    image: "/assets/works/aurobindo-logo.png",
    surface: "dark",
    fit: "cover",
    layout: "standard",
    summary:
      "Hand-crafted Bengali display lettering ('অরবিন্দ') framed inside a vibrant floral quilling crescent, soaring birds, and mandala inkwork.",
    challenge:
      "Capture warmth, literary heritage, and artisan craft in a cohesive square social emblem.",
    solution:
      "Paired organic olive-brown Bengali calligraphy with warm ochre paper texture, intricate mandala geometry, and tactile paper-craft blooms.",
    deliverables: ["Bengali Typography", "Floral Crest Composition", "Social Avatar"],
    outcome: "Established a distinctive handcrafted visual presence on social channels.",
    palette: ["#574C2A", "#D4BC7D", "#A13D2D"],
  },
  {
    id: "prayontim-51-logo",
    index: "07",
    title: "Prayontim 51 Batch Emblem",
    client: "BUTEX Batch 51",
    category: "Logos & Identity",
    year: "2024",
    location: "BUTEX, Dhaka",
    image: "/assets/works/prayontim-51-logo.png",
    surface: "dark",
    fit: "contain",
    layout: "standard",
    summary:
      "Kinetic angular Bengali display lettering ('প্রায়ন্তিম ৫১') forged in electric cyan highlights and deep midnight-blue facets.",
    challenge:
      "Deliver an energetic, youthful esports-inspired emblem for batch apparel, social avatars, and campus publication banners.",
    solution:
      "Built crisp beveled Bengali glyphs set inside a dynamic geometric frame with bright cyan edge accents.",
    deliverables: ["Custom Bengali Lettering", "Batch Crest", "Badge Variation"],
    outcome: "Featured across BUTEX Batch 51 merchandise and digital campaigns.",
    palette: ["#00D8FF", "#0A1B56", "#FFFFFF"],
  },

  // =========================================================================
  // 08–21 · PACKAGING & LABELS
  // =========================================================================
  {
    id: "nuren-clinical-trio",
    index: "08",
    title: "Nuren Clinical Skincare — Trio Showcase",
    client: "Nuren Skincare",
    category: "Packaging & Labels",
    year: "2025",
    location: "Dhaka, Bangladesh",
    image: "/assets/works/nuren-clinical-trio.png",
    surface: "dark",
    fit: "cover",
    layout: "featured",
    summary:
      "Full 3-angle studio presentation for Nuren Daily Skin Solution (120 mL), uniting brushed champagne hardware with clinical hierarchy.",
    challenge:
      "Present complex hypochlorous acid formulation details, usage steps, and five key skincare benefits cleanly around a slender cylindrical bottle.",
    solution:
      "Organized information into three crisp vertical faces—editorial front hero, structured clinical back table, and minimalist icon side column—finished in copper-gold on matte white.",
    deliverables: ["360° Bottle Label", "Ingredient Table Grid", "3D Product Render"],
    outcome: "Final production flagship design for Nuren's 120 mL clinical mist launch.",
    palette: ["#ECEAE4", "#9E7856", "#2B2B2A"],
  },
  {
    id: "nuren-daily-solution-bottle",
    index: "09",
    title: "Nuren Daily Skin Solution — Rose Gold Bottle",
    client: "Nuren Skincare",
    category: "Packaging & Labels",
    year: "2025",
    location: "Dhaka, Bangladesh",
    image: "/assets/works/nuren-daily-solution-bottle.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "100 mL clear atomizer mockup pairing frosted wrap typography, hairline copper dividers, and a rose-gold collar.",
    challenge:
      "Evaluate proportion, label legibility, and material warmth on clear cylindrical PET bottles prior to mass printing.",
    solution:
      "Balanced understated translucent matte stock with delicate hairline framing around 'Hypochlorous Acid Face & Body Mist' and a subtle botanical mark.",
    deliverables: ["Bottle Mockup Render", "Front Label Typographic Study"],
    outcome: "Validated shelf visibility and cap color pairing during packaging R&D.",
    palette: ["#C18A6E", "#6F6E6C", "#F6F5F3"],
  },
  {
    id: "nuren-daily-solution-label-coral",
    index: "10",
    title: "Nuren Daily Skin Solution — Wrap Spread",
    client: "Nuren Skincare",
    category: "Packaging & Labels",
    year: "2025",
    location: "Dhaka, Bangladesh",
    image: "/assets/works/nuren-daily-solution-label-coral.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "Flat production spread for the 100 mL Daily Skin Solution wrap featuring soft blush-peach waves, perforated fold guide, and structured claims grid.",
    challenge:
      "Communicate medical credibility (pH 5.5, 100 ppm HOCl) while keeping the front panel calm, spacious, and retail-friendly.",
    solution:
      "Split front and clinical back cleanly with a dotted center rule, grouping benefits in a balanced 2-column bullet grid above a crisp 6-cell claim matrix.",
    deliverables: ["Flat Wrap Layout", "Claims Matrix Grid", "Print Pre-Press"],
    outcome: "Served as the foundational clinical copy architecture for the product line.",
    palette: ["#A86D4E", "#383C42", "#FBF7F4"],
  },
  {
    id: "nuren-daily-solution-label-line",
    index: "11",
    title: "Nuren Daily Skin Solution — Minimalist Variant",
    client: "Nuren Skincare",
    category: "Packaging & Labels",
    year: "2025",
    location: "Dhaka, Bangladesh",
    image: "/assets/works/nuren-daily-solution-label-line.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "Refined monochrome-and-terracotta flat label exploration featuring custom octagonal badge icons for Alcohol Free, Fragrance Free, 100% Natural, and Cruelty Free.",
    challenge:
      "Test lighter hairline typography and custom vector seals for ultra-clean apothecary positioning.",
    solution:
      "Replaced heavy dividers with thin terracotta rules and designed bespoke geometric badges aligned along the lower clinical footer.",
    deliverables: ["Custom Seal Iconography", "Alternate Label Exploration"],
    outcome: "Produced the custom clean-formula icon set carried into subsequent iterations.",
    palette: ["#AD7758", "#6C6A67", "#F3F2F0"],
  },
  {
    id: "nuren-hocl-mist-bottle",
    index: "12",
    title: "Nuren HOCl Skin Mist — Silver Atomizer Mockup",
    client: "Nuren Skincare",
    category: "Packaging & Labels",
    year: "2025",
    location: "Dhaka, Bangladesh",
    image: "/assets/works/nuren-hocl-mist-bottle.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "100 mL silver-collared mist bottle study highlighting translucent water droplet textures and 'Brighten · Revive · Protect' messaging.",
    challenge:
      "Explore a hydration-forward aquatic visual direction contrasting with the warmer minimalist botanical labels.",
    solution:
      "Layered soft iridescent blue droplets over fine parametric contour lines beneath the bold charcoal Nuren wordmark.",
    deliverables: ["3D Bottle Visualization", "Aquatic Surface Concept"],
    outcome: "Provided client stakeholders a clear visual comparison between clinical and hydration aesthetics.",
    palette: ["#D3DCF0", "#2C2E33", "#A49E93"],
  },
  {
    id: "nuren-hocl-mist-label",
    index: "13",
    title: "Nuren HOCl Skin Mist — Die-Line Print File",
    client: "Nuren Skincare",
    category: "Packaging & Labels",
    year: "2025",
    location: "Dhaka, Bangladesh",
    image: "/assets/works/nuren-hocl-mist-label.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "Complete 3-panel wrap die-line incorporating directional usage, safety cautions, BSTI mark, EAN barcode, and fluid parametric wave vectors.",
    challenge:
      "Fit regulatory compliance marks, bilingual market standards, and full usage copy cleanly onto a 100 mL wrap without visual crowding.",
    solution:
      "Framed side panels in warm sand bands that anchor the cool sky-blue central panel while sweeping continuous contour lines across all three faces.",
    deliverables: ["Full Die-Line Wrap", "Barcode & Regulatory Specs", "Print Artworking"],
    outcome: "Prepared to commercial offset label printing tolerances.",
    palette: ["#E8DEC8", "#D9E4F7", "#3A2820"],
  },
  {
    id: "abid-anas-almond-bottle",
    index: "14",
    title: "Abid Anas Sweet Almond Oil — Bottle Mockup",
    client: "Abid Anas Aromatics",
    category: "Packaging & Labels",
    year: "2025",
    location: "Dhaka, Bangladesh",
    image: "/assets/works/abid-anas-almond-bottle.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "30 mL champagne-gold collared spray bottle mockup for 100% Pure & Cold Pressed Sweet Almond Oil.",
    challenge:
      "Position cold-pressed natural carrier oils with modern boutique skincare elegance suited for both retail shelves and e-commerce thumbnails.",
    solution:
      "Paired a crisp transparent glass mist silhouette with warm beige marbled waves, gold AA monogram, and realistic roasted almond illustration.",
    deliverables: ["30 mL Bottle Mockup", "Label Proportions", "E-Commerce Hero"],
    outcome: "Anchored the three-SKU retail launch for Abid Anas Aromatics.",
    palette: ["#C88D38", "#D9CCBE", "#2B2623"],
  },
  {
    id: "abid-anas-almond-label",
    index: "15",
    title: "Abid Anas Sweet Almond Oil — Label Wrap",
    client: "Abid Anas Aromatics",
    category: "Packaging & Labels",
    year: "2025",
    location: "Dhaka, Bangladesh",
    image: "/assets/works/abid-anas-almond-label.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "Print-ready horizontal wrap label featuring fluid marble waves, gold crest, cold-pressed & cruelty-free seals, and vertical side spine.",
    challenge:
      "Maintain uniform brand architecture across distinct oil variants while giving Sweet Almond Oil a warm, nutty visual signature.",
    solution:
      "Balanced left-hand application steps and right-hand benefits around the centered almond cluster and five circular purity icons.",
    deliverables: ["Wrap Label Artwork", "Icon Suite", "Print Spine Typography"],
    outcome: "Printed at 300 DPI for 30 mL bottle wrap production.",
    palette: ["#D3A97E", "#E6DED7", "#231F20"],
  },
  {
    id: "abid-anas-lavender-bottle",
    index: "16",
    title: "Abid Anas Lavender Oil — Bottle Mockup",
    client: "Abid Anas Aromatics",
    category: "Packaging & Labels",
    year: "2025",
    location: "Dhaka, Bangladesh",
    image: "/assets/works/abid-anas-lavender-bottle.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "30 mL metallic-lavender mist bottle visualization featuring painterly lavender sprigs, gold monogram, and cold-pressed certification badges.",
    challenge:
      "Differentiate the calming Lavender SKU immediately by hue and botanical centerpiece while preserving series-wide structural alignment.",
    solution:
      "Matched a brushed lilac atomizer collar to powdery watercolor lavender washes and a crisp violet title banner.",
    deliverables: ["SKU Colorway Mockup", "Botanical Front Layout"],
    outcome: "Created cohesive shelf blocking alongside the Almond and Coconut SKUs.",
    palette: ["#8B5FA6", "#E3D6F0", "#C88D38"],
  },
  {
    id: "abid-anas-lavender-label",
    index: "17",
    title: "Abid Anas Lavender Oil — Label Wrap",
    client: "Abid Anas Aromatics",
    category: "Packaging & Labels",
    year: "2025",
    location: "Dhaka, Bangladesh",
    image: "/assets/works/abid-anas-lavender-label.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "Full wrap label design combining watercolor lavender splatter textures, ECOCERT/FDA sourcing notes, and botanical border spine.",
    challenge:
      "Balance atmospheric floral softness with razor-sharp legibility for small-print ingredients, volume (30 mL), and usage directions.",
    solution:
      "Used clean high-contrast sans-serif callouts on clear pastel zones framing the textured botanical center column.",
    deliverables: ["Print Label Layout", "Spine Flourish", "Regulatory Badges"],
    outcome: "Approved for full commercial bottle wrap printing.",
    palette: ["#7E4E9C", "#EFE6FA", "#C88D38"],
  },
  {
    id: "abid-anas-coconut-bottle",
    index: "18",
    title: "Abid Anas Virgin Coconut Oil — Bottle Mockup",
    client: "Abid Anas Aromatics",
    category: "Packaging & Labels",
    year: "2025",
    location: "Dhaka, Bangladesh",
    image: "/assets/works/abid-anas-coconut-bottle.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "30 mL Virgin Coconut Oil bottle mockup pairing crisp cracked coconut splash art with champagne-gold hardware.",
    challenge:
      "Convey pure cold-pressed freshness visually within a compact 30 mL label footprint.",
    solution:
      "Centered a dynamic high-detail coconut water splash over soft pearl tones and subtle golden particulate shimmer.",
    deliverables: ["3D Bottle Mockup", "SKU Visual Direction"],
    outcome: "Completed the 3-variant Abid Anas Aromatics product showcase.",
    palette: ["#8E623D", "#F4ECE8", "#C88D38"],
  },
  {
    id: "abid-anas-coconut-label",
    index: "19",
    title: "Abid Anas Virgin Coconut Oil — Label Wrap",
    client: "Abid Anas Aromatics",
    category: "Packaging & Labels",
    year: "2025",
    location: "Dhaka, Bangladesh",
    image: "/assets/works/abid-anas-coconut-label.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "Expanded dual-application wrap layout detailing both hair and overnight skin routines alongside stippled bronze background textures.",
    challenge:
      "Accommodate double the usage copy compared to sibling SKUs without shrinking type below readable print thresholds.",
    solution:
      "Tightened vertical rhythm across the left usage column and right benefits column while anchoring the spine with crisp vertical title rules.",
    deliverables: ["Full Wrap Label", "Dual-Routine Copy Grid", "Print Production File"],
    outcome: "Delivered press-ready alongside Almond and Lavender wraps.",
    palette: ["#A6744C", "#F6EFE9", "#24201E"],
  },
  {
    id: "deshi-drops-brazil-label",
    index: "20",
    title: "Deshi Drops — World Cup Brazil Label",
    client: "Deshi Drops × Dr. Water",
    category: "Packaging & Labels",
    year: "2025",
    location: "Dhaka, Bangladesh",
    image: "/assets/works/deshi-drops-brazil-label.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "Custom 560 mL World Cup Brazil Edition water bottle wrap ('Hydration for O Jogo Bonito') fusing painted portraiture with national brushstroke energy.",
    challenge:
      "Turn everyday bottled drinking water into a spirited football collector edition while preserving mandatory BSTI, QR, BPA-free, and licensing marks.",
    solution:
      "Built a vertical composition blending textured green-and-gold Brazil flag strokes, stylized double-exposure portrait art, and a clean dark navy hydration bar.",
    deliverables: ["560 mL Bottle Sleeve", "Painterly Collage", "Regulatory Footer"],
    outcome: "Produced as a signature World Cup fan customization line for Deshi Drops.",
    palette: ["#1F7A3E", "#E6C229", "#262B3D"],
  },
  {
    id: "deshi-drops-argentina-label",
    index: "21",
    title: "Deshi Drops — World Cup Argentina Label",
    client: "Deshi Drops × Dr. Water",
    category: "Packaging & Labels",
    year: "2025",
    location: "Dhaka, Bangladesh",
    image: "/assets/works/deshi-drops-argentina-label.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "Custom 560 mL World Cup Argentina Edition sleeve ('Hydration for Campeones') pairing painted celeste-white strokes with a three-star tribute.",
    challenge:
      "Prepare a cohesive companion edition to the Brazil sleeve under a shared 560 mL bottle die-line.",
    solution:
      "Swapped the color register to Albiceleste sky blue and charcoal halftone portraiture crowned by three gold championship stars.",
    deliverables: ["560 mL Bottle Sleeve", "Championship Star Lockup", "Print File"],
    outcome: "Completed the dual-nation World Cup collector hydration series.",
    palette: ["#5B88B8", "#262B3D", "#E6C229"],
  },

  // =========================================================================
  // 22–26 · PRINT & EDITORIAL
  // =========================================================================
  {
    id: "udayan-diary-cover",
    index: "22",
    title: "Udayan Student Diary — Front Cover",
    client: "Udayan Higher Secondary School",
    category: "Print & Editorial",
    year: "2024",
    location: "Dhaka University Campus",
    image: "/assets/works/udayan-diary-cover.png",
    surface: "paper",
    fit: "contain",
    layout: "featured",
    summary:
      "Institutional student diary cover ('শিক্ষার্থী ডায়েরি') uniting sun-dappled brick texture, geometric corner borders, and line-art open book motif.",
    challenge:
      "Honor the architectural heritage of Udayan (Est. 1955) in a dignified tactile cover carried daily by students.",
    solution:
      "Set traditional crimson-gold school insignia and classic Bengali typography over warm sunlit masonry with crisp technical corner ornaments.",
    deliverables: ["Front Cover Design", "Corner Filigree Frame", "Bengali Typesetting"],
    outcome: "Adopted for the official Udayan Higher Secondary School student diary.",
    palette: ["#8B1E18", "#B39324", "#C9BCB0"],
  },
  {
    id: "udayan-diary-spread",
    index: "23",
    title: "Udayan Batch-18 — Memory Collage Spread",
    client: "Udayan Higher Secondary School",
    category: "Print & Editorial",
    year: "2024",
    location: "Dhaka University Campus",
    image: "/assets/works/udayan-diary-spread.png",
    surface: "paper",
    fit: "cover",
    layout: "standard",
    summary:
      "Editorial yearbook spread uniting torn-paper Polaroid snapshots of Batch-2018 sections ('গ্যালাক্সি', 'নীহারিকা', 'ধূমকেতু', 'উল্কা') and Rag Day.",
    challenge:
      "Preserve six large group photographs with warm nostalgia while honoring the historic red-brick campus facade behind them.",
    solution:
      "Pinned deckle-edge paper frames over a softly washed watercolor rendering of the Udayan campus building with handwritten-feel section captions.",
    deliverables: ["Double-Page Yearbook Spread", "Torn-Paper Framing", "Color Grading"],
    outcome: "Anchored the Batch-2018 alumni farewell and rag day commemorative section.",
    palette: ["#C8BFB2", "#59483B", "#2D6A4F"],
  },
  {
    id: "udayan-diary-back",
    index: "24",
    title: "Udayan Student Diary — Back Cover Quote",
    client: "Udayan Higher Secondary School",
    category: "Print & Editorial",
    year: "2024",
    location: "Dhaka University Campus",
    image: "/assets/works/udayan-diary-back.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "Minimalist sunlit-brick back cover spotlighting a lyrical Bengali couplet about Udayan as gentle light in moments of darkness.",
    challenge:
      "Close the diary visually with quiet emotional resonance matching the front cover's brick-and-shadow atmosphere.",
    solution:
      "Centered crisp drop-shadowed Bengali display verse across the open masonry field, framed purely by natural foliage shadows.",
    deliverables: ["Back Cover Composition", "Display Verse Typography"],
    outcome: "Completed the wraparound front-to-back diary jacket system.",
    palette: ["#C6B9AD", "#1D1B1A", "#8A7A6D"],
  },
  {
    id: "ena-notepad-front",
    index: "25",
    title: "ENA Ready Mix — Corporate Notepad Front",
    client: "ENA Group · Building Product",
    category: "Print & Editorial",
    year: "2024",
    location: "Dhaka, Bangladesh",
    image: "/assets/works/ena-notepad-front.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "Corporate notepad cover combining monochrome high-rise architecture, crimson rule bands, site-engineering vignettes, and a blueprint mixer sketch.",
    challenge:
      "Present heavy industrial concrete supply with clean editorial polish suitable for architectural firms and executive desks.",
    solution:
      "Framed a dramatic monochrome skyscraper in overlapping cobalt rectangles, anchored beneath by five site circular medallions and a technical line-drawn transit mixer.",
    deliverables: ["Corporate Notepad Cover", "Technical Truck Illustration", "Print Specs"],
    outcome: "Distributed across ENA Ready Mix engineering partners and corporate clients.",
    palette: ["#0077C0", "#D63638", "#2B2D30"],
  },
  {
    id: "ena-notepad-back",
    index: "26",
    title: "ENA Group — Subsidiaries Notepad Back Cover",
    client: "ENA Group",
    category: "Print & Editorial",
    year: "2024",
    location: "Dhaka & Rajshahi",
    image: "/assets/works/ena-notepad-back.jpg",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "Structured corporate back cover showcasing ENA Group's industrial plant, mirrored mixer fleet, sister concerns, and 4-office directory.",
    challenge:
      "Organize eight subsidiary brands and four regional addresses cleanly onto a single print back cover alongside hero photography.",
    solution:
      "Divided the page into three clear horizontal bands: industrial sky banner, twin mixer fleet centerpiece, and textured concrete logo matrix above a four-column footer.",
    deliverables: ["Back Cover Directory", "Subsidiary Logo Matrix", "Print Artwork"],
    outcome: "Unified all ENA Group divisions under one cohesive corporate giveaway.",
    palette: ["#0088CC", "#E11D24", "#5B646C"],
  },

  // =========================================================================
  // 27–31 · POSTERS & SOCIAL
  // =========================================================================
  {
    id: "deshi-drops-fb-cover",
    index: "27",
    title: "Deshi Drops — Facebook Brand Cover",
    client: "Deshi Drops",
    category: "Posters & Social",
    year: "2025",
    location: "Dhaka, Bangladesh",
    image: "/assets/works/deshi-drops-fb-cover.png",
    surface: "dark",
    fit: "contain",
    layout: "featured",
    summary:
      "Wide-format Facebook header combining high-speed bottle splash photography with floating water droplets and 'Your Brand. Every Sip' positioning.",
    challenge:
      "Capture tactile refreshment inside tight social banner safe-zones without obscuring the centerpiece brand mark.",
    solution:
      "Anchored the bottle splash on the left safe margin while centering the Deshi Drops lockup across sunlit pool-caustic ripples.",
    deliverables: ["Social Cover Banner", "Water Splash Compositing"],
    outcome: "Launched as the primary brand banner on Deshi Drops' official Facebook page.",
    palette: ["#45A8F5", "#0E4C78", "#E6F4FE"],
  },
  {
    id: "edc-iftar-2026",
    index: "28",
    title: "EDC Iftar 2026 — Event Invitation Poster",
    client: "Economics Debating Club, JnU",
    category: "Posters & Social",
    year: "2026",
    location: "Jagannath University, Dhaka",
    image: "/assets/works/edc-iftar-2026.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "Warm terracotta and antique-gold Ramadan gathering poster featuring hanging fanoos lanterns, sweeping golden arc, and percussion drums.",
    challenge:
      "Keep event date, time (4:30 PM), and venue instantly scannable in mobile feeds while evoking festive warmth.",
    solution:
      "Structured event logistics inside a rich burnt-sienna curved panel trimmed in metallic gold, isolating the time callout in a contrasting ochre pill.",
    deliverables: ["Event Social Poster", "Festive Illustration Layout"],
    outcome: "Drove student outreach and registration for the 2026 Economics Dept. Iftar.",
    palette: ["#7B3B1E", "#D9A441", "#D8C6A8"],
  },
  {
    id: "jucsu-election-campaign",
    index: "29",
    title: "JUCSU Election 2025 — Candidate Poster",
    client: "Md. Annon Bin Rahman",
    category: "Posters & Social",
    year: "2025",
    location: "Jagannath University, Dhaka",
    image: "/assets/works/jucsu-election-campaign.png",
    surface: "dark",
    fit: "contain",
    layout: "standard",
    summary:
      "Campus election campaign key visual uniting architectural university silhouettes, torn archival parchment borders, and expressive Bengali headlines.",
    challenge:
      "Convey leadership gravitas and panel unity ('ঐক্যবদ্ধ নির্ভীক জবিয়ান') in an immediate, memorable social campaign frame.",
    solution:
      "Framed the candidate portrait against an illuminated royal-blue campus facade with crisp white outline separation and bold crimson-ink portfolio typography.",
    deliverables: ["Campaign Key Visual", "Bengali Display Lockup", "Social Portrait"],
    outcome: "Served as the primary digital poster for the Social Service & Student Welfare campaign.",
    palette: ["#15418C", "#8B1C1C", "#EDE4D3"],
  },
  {
    id: "edc-president-feature",
    index: "30",
    title: "EDC Executive Committee — President Feature",
    client: "Economics Debating Club, JnU",
    category: "Posters & Social",
    year: "2025",
    location: "Jagannath University, Dhaka",
    image: "/assets/works/edc-president-feature.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "Square editorial montage honoring 2025–26 EDC President Md. Annon Bin Rahman, backed by torn paper strips of candid debate room memories.",
    challenge:
      "Celebrate an incoming club president while honoring the everyday debating sessions, workshops, and peers behind the tenure.",
    solution:
      "Sandwiched a collage of archival club photography between jagged deckle-edge paper tears over warm kraft parchment with handwritten Bengali debate callouts.",
    deliverables: ["Executive Spotlight Poster", "Archival Photo Collage", "Typography"],
    outcome: "Published as the flagship announcement for the 2025–26 Executive Committee reveal.",
    palette: ["#DFC9AE", "#4F3810", "#F0EDE6"],
  },
  {
    id: "wanted-annon-poster",
    index: "31",
    title: "Wanted: M. D. Annon — Custom Character Poster",
    client: "Editorial Tribute Poster",
    category: "Posters & Social",
    year: "2025",
    location: "Dhaka, Bangladesh",
    image: "/assets/works/wanted-annon-poster.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "Collectors-style 'Dead or Alive' parchment poster fusing nocturnal torchlight photography with classic One Piece bounty typography.",
    challenge:
      "Blend a real night-time crowd photograph seamlessly into vintage anime bounty print aesthetics without harsh digital edges.",
    solution:
      "Color-graded the torchlit portrait to warm sepia tones inside aged parchment grain, paired with hand-distressed slab serif titles and bounty numerals.",
    deliverables: ["Custom Print Poster", "Color Grading & Texture", "Display Typography"],
    outcome: "Delivered in high-resolution print format (3508×4961 px) for framing.",
    palette: ["#D7CCB4", "#4D3D24", "#1F1A14"],
  },

  // =========================================================================
  // 32–36 · CERTIFICATES
  // =========================================================================
  {
    id: "nla-cert-debate-2013",
    index: "32",
    title: "NLA Debate Competition Certificate (2013)",
    client: "Newcastle Law Academy",
    category: "Certificates",
    year: "2013",
    location: "Newcastle Law Academy",
    image: "/assets/works/nla-cert-debate-2013.png",
    surface: "paper",
    fit: "contain",
    layout: "featured",
    summary:
      "Landscape Certificate of Participation pairing subtle botanical line-art watermarks with architectural double-rule L-corner brackets.",
    challenge:
      "Balance formal legal authority with graceful celebratory typography for debate tournament finalists and participants.",
    solution:
      "Paired a tall refined serif 'CERTIFICATE' header and handwritten script recipient line against an embossed NLA shield watermark and crisp corner rules.",
    deliverables: ["Print Certificate Template", "Custom Watermark Layer", "Typesetting"],
    outcome: "Issued for the Newcastle Law Academy Debate Competition.",
    palette: ["#8B725D", "#262626", "#F7F5F2"],
  },
  {
    id: "nla-cert-moot-2012",
    index: "33",
    title: "NLA Intra Moot Competition Certificate (2012)",
    client: "Newcastle Law Academy",
    category: "Certificates",
    year: "2012",
    location: "Newcastle Law Academy",
    image: "/assets/works/nla-cert-moot-2012.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "Traditional ivory diploma framed by antique gold scrollwork corners and centered institutional crest for Intra Moot participants.",
    challenge:
      "Establish timeless courtroom prestige suitable for framing and academic portfolios.",
    solution:
      "Used warm antique brass ink (#9F732E) for corner flourishes, underline rule, and uppercase display lettering over lightly textured parchment.",
    deliverables: ["Diploma Frame Design", "Institutional Seal Layout"],
    outcome: "Presented to participants of the November 2012 Intra Moot Competition.",
    palette: ["#9F732E", "#1F2937", "#F7F3E9"],
  },
  {
    id: "nla-cert-odr-2024",
    index: "34",
    title: "NLA Online Dispute Resolution Certificate (2024)",
    client: "Newcastle Law Academy",
    category: "Certificates",
    year: "2024",
    location: "Newcastle Law Academy",
    image: "/assets/works/nla-cert-odr-2024.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "Contemporary portrait Certificate of Achievement framed in deep slate-teal with sweeping parametric line contours and bold geometric sans headers.",
    challenge:
      "Modernize NLA's certificate aesthetic for digital and online dispute resolution workshops while honoring institutional continuity.",
    solution:
      "Replaced ornate filigree with scalloped corner frames, subtle silk-fold sheen textures, and flowing monochrome topographic contour ribbons.",
    deliverables: ["Modern Portrait Certificate", "Parametric Linework", "Print Ready"],
    outcome: "Awarded to graduates of the January 2024 Online Dispute Resolution Workshop.",
    palette: ["#2D4E60", "#ECECEE", "#1E293B"],
  },
  {
    id: "nla-cert-workshop-2023",
    index: "35",
    title: "NLA Debate Workshop Certificate (2023)",
    client: "Newcastle Law Academy",
    category: "Certificates",
    year: "2023",
    location: "Newcastle Law Academy",
    image: "/assets/works/nla-cert-workshop-2023.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "Heritage warm-taupe certificate bordered by intricate Victorian botanical corner ornaments and italic calligraphic titles.",
    challenge:
      "Convey academic ceremony and lasting honor for intensive workshop attendees.",
    solution:
      "Combined classic italic serif headers, centered signatory rules for Principal Barrister MA Muntakim, and deeply detailed ornamental borders.",
    deliverables: ["Ornamental Border Layout", "Calligraphic Hierarchy"],
    outcome: "Conferred at the April 2023 Newcastle Law Academy Debate Workshop.",
    palette: ["#DCD2C8", "#4A433E", "#111111"],
  },
  {
    id: "nla-cert-arbitration-2012",
    index: "36",
    title: "NLA Arbitration Workshop Certificate (2012)",
    client: "Newcastle Law Academy",
    category: "Certificates",
    year: "2012",
    location: "Newcastle Law Academy",
    image: "/assets/works/nla-cert-arbitration-2012.png",
    surface: "paper",
    fit: "contain",
    layout: "standard",
    summary:
      "Portrait Certificate of Participation anchored by faceted plum-and-obsidian geometric corner ribbons over tactile cold-press paper.",
    challenge:
      "Inject sharp architectural energy into a formal vertical certificate format without distracting from recipient legibility.",
    solution:
      "Positioned opposing folded geometric ribbons in deep aubergine and charcoal at the top-left and bottom-right corners, echoed by plum hairline typography.",
    deliverables: ["Portrait Diploma Design", "Geometric Ribbon Graphic"],
    outcome: "Issued for the Newcastle Law Academy Arbitration Workshop.",
    palette: ["#66335A", "#262324", "#F2F4F5"],
  },
];

export const PORTFOLIO_WORKS: PortfolioWork[] = RAW_PORTFOLIO_WORKS.map(
  (work) => ({
    ...work,
    image: assetUrl(work.image),
  })
);

export const WORK_CATEGORIES: WorkCategory[] = [
  "All",
  "Logos & Identity",
  "Packaging & Labels",
  "Print & Editorial",
  "Posters & Social",
  "Certificates",
];

export interface PracticePillar {
  number: string;
  title: string;
  description: string;
  deliverables: string;
}

export const PRACTICE_PILLARS: PracticePillar[] = [
  {
    number: "01",
    title: "Logos & Visual Identity",
    description:
      "Clean brand marks, bilingual Bengali and Latin logotypes, and everyday stationery thoughtfully designed for clear recognition across print and digital.",
    deliverables: "Albatross · Nuren · Deshi Drops · MOOT · Prayontim",
  },
  {
    number: "02",
    title: "Product Packaging & Bottle Labels",
    description:
      "Print-ready wrap layouts, clear ingredient typography, and bottle mockups for skincare formulations, essential oils, and custom beverage runs.",
    deliverables: "Nuren Skincare · Abid Anas Aromatics · Deshi Drops",
  },
  {
    number: "03",
    title: "Print, Editorial & Event Posters",
    description:
      "School diaries, yearbook spreads, corporate notepads, campus posters, and festive invitations thoughtfully arranged for print and social sharing.",
    deliverables: "Udayan School · ENA Group · EDC JnU · JUCSU",
  },
  {
    number: "04",
    title: "Certificates & Institutional Credentials",
    description:
      "Formal diplomas and recognition certificates carefully formatted with balanced crests, ornamental borders, and legible typography.",
    deliverables: "Newcastle Law Academy Certificate Suite",
  },
];

export interface StudioMetric {
  value: string;
  label: string;
  context: string;
}

export const STUDIO_METRICS: StudioMetric[] = [
  {
    value: "36",
    label: "Archived Works",
    context: "Logos, packaging, print & certificates",
  },
  {
    value: "05",
    label: "Work Categories",
    context: "Identity to credentials",
  },
  {
    value: "11",
    label: "Brands & Institutions",
    context: "Commercial, academic & civic",
  },
  {
    value: "02",
    label: "Working Scripts",
    context: "Bengali & Latin typography",
  },
];
