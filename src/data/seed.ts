import {
  FaqItem,
  IndustryItem,
  Product,
  ProjectCaseStudy,
  ServiceSolution,
  SiteSettings,
} from "@/types";
import { SITE_CONFIG } from "@/config/site";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  companyName: SITE_CONFIG.name,
  tagline: SITE_CONFIG.tagline,
  phone: SITE_CONFIG.phone,
  phoneDisplay: SITE_CONFIG.phoneDisplay,
  whatsappNumber: SITE_CONFIG.whatsappNumber,
  email: SITE_CONFIG.email,
  address: SITE_CONFIG.location,
  heroEyebrow: "B2B Automation & Access Products",
  heroTitle: "Precision Access & Automation Built for a Smarter Tomorrow",
  heroSubtitle:
    "Gate automation, shutter motors, curtain motors, digital door locks, and zipscreen systems engineered for architects, builders, developers, and commercial facilities.",
  seoTitle: SITE_CONFIG.defaultSeoTitle,
  seoDescription: SITE_CONFIG.defaultSeoDescription,
};

export const SEED_PRODUCTS: Product[] = [
  {
    id: "gate-automation",
    slug: "gate-automation",
    name: "Gate Automation",
    category: "Gate Automation",
    shortDescription:
      "Motorized sliding, swing, and roller gate drive systems designed for reliable perimeter access across commercial, industrial, and residential projects.",
    description:
      "STRIV Automation supplies B2B gate automation hardware covering Sliding, Swing, and Roller gate configurations. Built for high-reliability perimeter access control, our gate drive systems help builders, commercial campuses, and system integrators deliver smooth, controlled vehicle and entry management.",
    image: "/images/product-gate-automation.jpg",
    variants: ["Sliding Gate Automation", "Swing Gate Automation", "Roller Gate Automation"],
    applications: [
      "Commercial complexes & corporate campuses",
      "Gated residential developments & villas",
      "Industrial compounds & warehouse yards",
      "Institutional & hospitality entrances",
    ],
    highlights: [
      "Available in Sliding, Swing, and Roller configurations",
      "Engineered for dependable daily perimeter access",
      "Compatible with remote, keypad, and access-control workflows",
      "B2B project supply and technical selection support",
    ],
    featured: true,
    order: 1,
    seoTitle: "Gate Automation (Sliding, Swing, Roller) | STRIV AUTOMATION",
    seoDescription:
      "B2B Sliding, Swing, and Roller gate automation systems supplied by STRIV Automation in Kakkur, Calicut for commercial, industrial, and architectural projects.",
  },
  {
    id: "shutter-motors",
    slug: "shutter-motors",
    name: "Shutter Motors",
    category: "Shutter Motors",
    shortDescription:
      "Heavy-duty motorized rolling shutter drives built for commercial storefronts, showrooms, warehouses, and industrial bays.",
    description:
      "Our B2B shutter motor range delivers consistent, effortless operation for commercial and industrial rolling shutters. Designed to replace strenuous manual lifting with smooth motorized control, STRIV shutter drives support retail showrooms, logistics facilities, and commercial developments.",
    image: "/images/product-shutter-motors.jpg",
    variants: ["Commercial Rolling Shutter Motors", "Industrial Shutter Drive Systems"],
    applications: [
      "Retail showrooms & shopping complexes",
      "Warehouses & logistics loading bays",
      "Commercial garages & parking enclosures",
      "Industrial workshops & storage facilities",
    ],
    highlights: [
      "Smooth, reliable motorized rolling shutter operation",
      "Suited for commercial storefronts and industrial openings",
      "Reduces manual effort and improves opening/closing consistency",
      "Backed by B2B consultation for motor sizing & selection",
    ],
    featured: true,
    order: 2,
    seoTitle: "Shutter Motors for Commercial & Industrial Projects | STRIV AUTOMATION",
    seoDescription:
      "Reliable B2B rolling shutter motors for commercial storefronts, showrooms, and warehouses from STRIV Automation, Calicut.",
  },
  {
    id: "curtain-motors",
    slug: "curtain-motors",
    name: "Curtain Motors",
    category: "Curtain Motors",
    shortDescription:
      "Quiet, smooth motorized curtain drive systems for hospitality suites, executive boardrooms, and architectural interiors.",
    description:
      "STRIV Curtain Motors bring refined automated daylight control to commercial interiors, hotels, executive offices, and luxury residential developments. Designed to integrate cleanly with architectural window treatments, our curtain drives deliver effortless, consistent motion across wide glazing spans.",
    image: "/images/product-curtain-motors.jpg",
    variants: ["Motorized Curtain Tracks", "Architectural Drapery Drives"],
    applications: [
      "Hotels, resorts & luxury hospitality suites",
      "Corporate boardrooms & executive offices",
      "High-end residential developments & model apartments",
      "Auditoriums, lounges & showrooms",
    ],
    highlights: [
      "Clean architectural integration for modern glazing",
      "Smooth, quiet motorized drapery operation",
      "Ideal for hospitality, corporate, and turnkey interior projects",
      "Consistent bulk B2B supply for multi-room developments",
    ],
    featured: true,
    order: 3,
    seoTitle: "Motorized Curtain Motors for B2B Interiors | STRIV AUTOMATION",
    seoDescription:
      "B2B motorized curtain motors and drapery automation systems for hotels, offices, and architectural projects by STRIV Automation.",
  },
  {
    id: "digital-door-locks",
    slug: "digital-door-locks",
    name: "Digital Door Locks",
    category: "Digital Door Locks",
    shortDescription:
      "Modern keyless digital access locks combining architectural aesthetics with secure multi-mode entry for commercial and residential doors.",
    description:
      "STRIV Digital Door Locks provide modern keyless access security for corporate offices, hospitality rooms, builders' projects, and architectural entrances. Combining sleek dark architectural hardware with convenient credential access, our locks elevate both security and entry experience.",
    image: "/images/product-digital-locks.jpg",
    variants: ["Smart Architectural Lever Locks", "Commercial Keyless Access Locks"],
    applications: [
      "Corporate cabins & executive offices",
      "Boutique hotels & serviced apartments",
      "Premium residential towers & gated villas",
      "Interior design & turnkey builder projects",
    ],
    highlights: [
      "Keyless convenience with sleek modern hardware design",
      "Suited for timber and modern architectural doors",
      "Built for multi-unit builder and commercial deployments",
      "Dedicated B2B trade support for door-hardware specification",
    ],
    featured: true,
    order: 4,
    seoTitle: "Digital Door Locks for Commercial & Builder Projects | STRIV AUTOMATION",
    seoDescription:
      "Keyless digital door locks and smart access hardware supplied B2B by STRIV Automation for developers, architects, and businesses.",
  },
  {
    id: "zipscreen-automation",
    slug: "zipscreen-automation",
    name: "Zipscreen Automation",
    category: "Zipscreen Automation",
    shortDescription:
      "Motorized exterior zipscreen shading systems engineered for outdoor lounges, balconies, cafes, and architectural facades.",
    description:
      "STRIV Zipscreen Automation transforms outdoor terraces, pergolas, balconies, and commercial hospitality decks into usable all-weather spaces. With precision motorized side-guided shading, zipscreens help architects and facility operators manage sun glare, heat, and privacy effortlessly.",
    image: "/images/product-zipscreen.jpg",
    variants: ["Motorized Exterior Zipscreens", "Architectural Pergola & Facade Shading"],
    applications: [
      "Cafes, restaurants & outdoor hospitality decks",
      "Resort pergolas, patios & poolside lounges",
      "Commercial facades & sun-control balconies",
      "Luxury villas & architectural outdoor spaces",
    ],
    highlights: [
      "Motorized vertical shading for exterior architectural openings",
      "Enhances thermal comfort, glare control, and outdoor usability",
      "Clean side-guided finish suited to contemporary architecture",
      "Project-ready B2B specification and supply support",
    ],
    featured: true,
    order: 5,
    seoTitle: "Zipscreen Automation & Motorized Outdoor Shading | STRIV AUTOMATION",
    seoDescription:
      "B2B motorized zipscreen automation systems for hospitality terraces, pergolas, and commercial facades by STRIV Automation.",
  },
];

export const SEED_SERVICES: ServiceSolution[] = [
  {
    id: "perimeter-gate-access",
    slug: "perimeter-gate-access",
    title: "Perimeter & Gate Access Automation",
    subtitle: "Sliding, Swing & Roller Gate Solutions",
    shortDescription:
      "End-to-end B2B gate automation supply for commercial entrances, industrial yards, and gated communities.",
    description:
      "We help contractors, builders, and facility managers specify the right sliding, swing, or roller gate automation hardware for site geometry, gate weight, and daily traffic patterns—ensuring reliable perimeter control from day one.",
    image: "/images/product-gate-automation.jpg",
    benefits: [
      "Controlled vehicle access for commercial and gated sites",
      "Matched drive selection across sliding, swing, and roller gates",
      "Consistent hardware sourcing for multi-site projects",
      "Technical consultation aligned with civil and electrical readiness",
    ],
    applications: [
      "Corporate parks & office campuses",
      "Industrial warehouses & logistics yards",
      "Residential gated communities",
      "Hospitals & educational institutions",
    ],
    relatedProducts: ["gate-automation"],
    featured: true,
    order: 1,
  },
  {
    id: "commercial-shutter-automation",
    slug: "commercial-shutter-automation",
    title: "Commercial & Industrial Shutter Automation",
    subtitle: "Motorized Rolling Shutter Systems",
    shortDescription:
      "Dependable motorized shutter drives tailored for retail showrooms, commercial complexes, and warehouse bays.",
    description:
      "Streamline daily opening and closing operations across retail storefronts and industrial bays with STRIV shutter motor solutions. We work directly with fabricators, builders, and facility operators to match drive systems to opening dimensions and usage demands.",
    image: "/images/product-shutter-motors.jpg",
    benefits: [
      "Effortless motorized operation for large and frequent-use shutters",
      "Improved operational speed at commercial openings and loading bays",
      "Reliable B2B supply for shutter fabricators and project contractors",
      "Cleaner facade finish with motorized control options",
    ],
    applications: [
      "Retail showrooms & commercial malls",
      "Logistics warehouses & storage units",
      "Automobile workshops & service bays",
      "Commercial basement & garage enclosures",
    ],
    relatedProducts: ["shutter-motors"],
    featured: true,
    order: 2,
  },
  {
    id: "architectural-shading-curtains",
    slug: "architectural-shading-curtains",
    title: "Interior Curtain & Exterior Zipscreen Shading",
    subtitle: "Motorized Daylight & Climate Shading",
    shortDescription:
      "Unified interior curtain motors and exterior zipscreen automation for hospitality, corporate, and architectural projects.",
    description:
      "From silent motorized hotel drapery to exterior motorized zipscreens for terraces and facades, STRIV enables architects and interior contractors to deliver refined daylight management and outdoor comfort across commercial and residential projects.",
    image: "/images/product-zipscreen.jpg",
    benefits: [
      "Single B2B partner for both interior curtain motors and exterior zipscreens",
      "Elevates guest experience in hotels, lounges, and executive offices",
      "Reduces solar heat gain and glare across large architectural glazing",
      "Clean, concealed-friendly hardware designed for modern interiors",
    ],
    applications: [
      "Hotels, resorts & boutique hospitality",
      "Executive boardrooms & commercial offices",
      "Outdoor cafes, pergolas & rooftop lounges",
      "Turnkey architectural residential developments",
    ],
    relatedProducts: ["curtain-motors", "zipscreen-automation"],
    featured: true,
    order: 3,
  },
  {
    id: "smart-door-access-systems",
    slug: "smart-door-access-systems",
    title: "Smart Digital Door Access Solutions",
    subtitle: "Keyless Entry for Modern Spaces",
    shortDescription:
      "Architectural digital door locks supplied at project scale for builders, offices, and hospitality operators.",
    description:
      "Upgrade building access with STRIV digital door lock solutions. Designed for developers, interior designers, and commercial facility teams who want dependable keyless security paired with refined architectural hardware.",
    image: "/images/product-digital-locks.jpg",
    benefits: [
      "Eliminates key management friction across multi-unit properties",
      "Sleek modern finishes that complement architectural door designs",
      "Scalable B2B procurement for residential towers and commercial floors",
      "Guidance on door compatibility prior to site installation",
    ],
    applications: [
      "Commercial office suites & meeting rooms",
      "Serviced apartments & hospitality rooms",
      "Multi-unit residential developments",
      "Architect-designed villas & studios",
    ],
    relatedProducts: ["digital-door-locks"],
    featured: true,
    order: 4,
  },
];

export const SEED_INDUSTRIES: IndustryItem[] = [
  {
    id: "builders-developers",
    slug: "builders-developers",
    name: "Builders & Real Estate Developers",
    summary:
      "Reliable B2B automation and access hardware for residential towers, gated communities, and commercial developments.",
    image: "/images/hero-gate.jpg",
    challenges: [
      "Coordinating multiple automation vendors across gates, doors, and shading",
      "Ensuring consistent product quality and supply timelines across project phases",
      "Meeting modern buyer expectations for automated access and security",
    ],
    solutions: [
      "Gate Automation (Sliding, Swing, Roller) for main & villa entrances",
      "Digital Door Locks for multi-unit apartment and villa doors",
      "Curtain Motors & Zipscreen Automation for premium units and common lounges",
    ],
    benefits: [
      "Single B2B partner for five core access & automation categories",
      "Predictable procurement and technical specification alignment",
      "Higher perceived architectural value across handed-over projects",
    ],
    order: 1,
  },
  {
    id: "architects-interior-designers",
    slug: "architects-interior-designers",
    name: "Architects & Interior Designers",
    summary:
      "Clean, modern automation hardware that integrates seamlessly into contemporary facades and interiors.",
    image: "/images/product-curtain-motors.jpg",
    challenges: [
      "Bulky automation hardware disrupting clean architectural elevations and ceilings",
      "Coordinating electrical and structural provisions early in the design stage",
      "Finding dependable exterior shading and drapery motors for wide spans",
    ],
    solutions: [
      "Motorized Curtain Motors for minimalist ceiling pockets and tall glazing",
      "Zipscreen Automation for outdoor terraces, balconies, and pergolas",
      "Sleek Digital Door Locks and architectural Gate Automation systems",
    ],
    benefits: [
      "Pre-installation technical coordination for clean concealed detailing",
      "Aesthetic hardware finishes suited to luxury commercial and residential spaces",
      "Direct B2B consultation during design and BOQ preparation",
    ],
    order: 2,
  },
  {
    id: "commercial-retail",
    slug: "commercial-retail",
    name: "Commercial Buildings & Retail Showrooms",
    summary:
      "Durable shutter, gate, and access automation built for daily commercial operations.",
    image: "/images/product-shutter-motors.jpg",
    challenges: [
      "Heavy manual rolling shutters slowing down daily store openings and closings",
      "Managing vehicle entry and secure staff access across commercial premises",
      "Maintaining a polished storefront and office interior environment",
    ],
    solutions: [
      "Shutter Motors for storefronts, showrooms, and commercial enclosures",
      "Gate Automation for commercial parking and perimeter entry",
      "Digital Door Locks for executive offices and restricted rooms",
    ],
    benefits: [
      "Faster, safer daily opening and closing routines",
      "Consistent commercial-grade access control across entry points",
      "Reduced operational wear from manual shutter handling",
    ],
    order: 3,
  },
  {
    id: "hospitality-resorts",
    slug: "hospitality-resorts",
    name: "Hospitality, Hotels & Resorts",
    summary:
      "Elevated guest comfort through silent curtain automation, outdoor zipscreens, and smart door access.",
    image: "/images/product-zipscreen.jpg",
    challenges: [
      "Delivering effortless room ambiance and outdoor dining comfort in changing weather",
      "Managing high-frequency door access across guest suites and private lounges",
      "Balancing aesthetic refinement with dependable everyday operation",
    ],
    solutions: [
      "Curtain Motors for guest rooms, suites, and banquet halls",
      "Zipscreen Automation for outdoor cafes, decks, and poolside pergolas",
      "Digital Door Locks and automated perimeter gates for property arrival",
    ],
    benefits: [
      "Memorable, modern guest experience from arrival gate to room",
      "Expanded usability of outdoor hospitality spaces year-round",
      "Streamlined B2B sourcing for new builds and property upgrades",
    ],
    order: 4,
  },
  {
    id: "industrial-warehousing",
    slug: "industrial-warehousing",
    name: "Industrial Facilities & Warehouses",
    summary:
      "Dependable gate and shutter motorization designed for heavy-duty access points and logistics yards.",
    image: "/images/product-gate-automation.jpg",
    challenges: [
      "Controlling heavy perimeter gates and wide loading-bay shutters efficiently",
      "Minimizing manual strain and bottlenecks during peak dispatch hours",
      "Sourcing reliable drive hardware backed by responsive B2B support",
    ],
    solutions: [
      "Sliding, Swing & Roller Gate Automation for compound entrances",
      "Industrial Shutter Motors for warehouse bays and loading docks",
      "Digital Door Locks for administrative and control-room access",
    ],
    benefits: [
      "Smooth, controlled entry for commercial vehicles and logistics flow",
      "Improved site security and operational efficiency",
      "Direct B2B consultation for site-matched drive selection",
    ],
    order: 5,
  },
  {
    id: "dealers-integrators",
    slug: "dealers-integrators",
    name: "Fabricators, Contractors & System Integrators",
    summary:
      "Dedicated B2B supply partner for gate fabricators, shutter manufacturers, and automation integrators.",
    image: "/images/about-architecture.jpg",
    challenges: [
      "Sourcing dependable automation hardware across multiple categories from one supplier",
      "Getting timely product guidance and B2B pricing for client tenders and BOQs",
      "Delivering reliable post-installation performance to end clients",
    ],
    solutions: [
      "Direct B2B supply across Gate Automation, Shutter Motors, Curtain Motors, Digital Door Locks, and Zipscreens",
      "Trade-focused technical guidance for product matching",
      "Project quotation support for ongoing commercial and residential builds",
    ],
    benefits: [
      "Streamlined B2B procurement from Kakkur, Calicut",
      "Consistent product portfolio tailored to Indian site conditions",
      "Responsive trade desk via phone, WhatsApp, and email",
    ],
    order: 6,
  },
];

export const SEED_PROJECTS: ProjectCaseStudy[] = [];

export const SEED_FAQS: FaqItem[] = [
  {
    id: "faq-1",
    category: "PRODUCTS",
    question: "What automation and access products does STRIV Automation supply?",
    answer:
      "STRIV Automation focuses on five core B2B product categories: Gate Automation (Sliding, Swing, and Roller), Shutter Motors, Curtain Motors, Digital Door Locks, and Zipscreen Automation.",
    featured: true,
    order: 1,
  },
  {
    id: "faq-2",
    category: "PRODUCTS",
    question: "Which types of gates can be automated with STRIV Gate Automation?",
    answer:
      "We supply gate automation solutions for Sliding, Swing, and Roller gates. Our team helps you select the right drive configuration based on your site layout, gate type, and usage requirements.",
    featured: true,
    order: 2,
  },
  {
    id: "faq-3",
    category: "PRODUCTS",
    question: "Where are Zipscreen Automation systems typically used?",
    answer:
      "Motorized Zipscreens are ideal for commercial outdoor dining areas, resort pergolas, balconies, patios, and sun-exposed architectural facades where glare control, weather protection, and a clean modern look are required.",
    featured: false,
    order: 3,
  },
  {
    id: "faq-4",
    category: "B2B & PARTNERSHIPS",
    question: "Who does STRIV Automation work with?",
    answer:
      "STRIV Automation is a B2B automation and access products company serving builders, real estate developers, architects, interior designers, commercial facility owners, gate and shutter fabricators, contractors, and system integrators.",
    featured: true,
    order: 1,
  },
  {
    id: "faq-5",
    category: "B2B & PARTNERSHIPS",
    question: "Can we source multiple product categories for a single commercial or residential project?",
    answer:
      "Yes. Many of our B2B partners combine Gate Automation, Shutter Motors, Curtain Motors, Digital Door Locks, and Zipscreen Automation under one consolidated quotation for smoother project coordination.",
    featured: true,
    order: 2,
  },
  {
    id: "faq-6",
    category: "B2B & PARTNERSHIPS",
    question: "How do I request a B2B quotation or project consultation?",
    answer:
      "You can submit your project requirements through our Contact / Request a Quote form, call us directly on +91 96333 43488, message us on WhatsApp, or email infostrivautomation@gmail.com with your project details.",
    featured: true,
    order: 3,
  },
  {
    id: "faq-7",
    category: "TECHNICAL & PLANNING",
    question: "At what stage of construction should we involve STRIV Automation?",
    answer:
      "Involving our team during the architectural planning or electrical layout stage helps ensure proper power points, conduits, and structural clearances for gates, shutters, curtain tracks, and zipscreens.",
    featured: true,
    order: 1,
  },
  {
    id: "faq-8",
    category: "TECHNICAL & PLANNING",
    question: "What details should we share to receive an accurate B2B quote?",
    answer:
      "Sharing your project type, required product categories, approximate quantities or opening sizes (for gates, shutters, curtains, or zipscreens), and project timeline allows our team to prepare an accurate quotation quickly.",
    featured: false,
    order: 2,
  },
  {
    id: "faq-9",
    category: "CONTACT & LOCATION",
    question: "Where is STRIV Automation located?",
    answer:
      "STRIV Automation is based in Kakkur, Calicut, Kerala. Reach us at +91 96333 43488 or infostrivautomation@gmail.com to schedule a business consultation.",
    featured: false,
    order: 1,
  },
];
