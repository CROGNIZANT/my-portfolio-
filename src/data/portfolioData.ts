import spendTrackerImg from "../assets/images/spend_tracker_visual_1791048882406.jpg";
import xzeeImg from "../assets/images/project_portfolio_visual_1791046656795.jpg";
import videoMotionReelImg from "../assets/images/video_motion_reel_1794899574258.jpg";
import videoBrandFilmImg from "../assets/images/video_brand_film_1794899575830.jpg";
import videoProductTrailerImg from "../assets/images/video_product_trailer_1794899576427.jpg";
import photoBrutalistArchImg from "../assets/images/photo_brutalist_arch_1794899575255.jpg";
import photoNightStreetImg from "../assets/images/photo_night_street_1794899576856.jpg";
import photoStudioCraftImg from "../assets/images/photo_studio_craft_1794899576639.jpg";

export interface Project {
  id: string;
  number: string;
  bgText: string;
  category: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  tags: string[];
  gradientClass: string;
  client: string;
  year: string;
  deliverables: string[];
  highlight: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface VideoWork {
  id: string;
  number: string;
  title: string;
  category: string;
  duration: string;
  durationSeconds: number;
  resolution: string;
  year: string;
  description: string;
  thumbnail: string;
  chapters: { label: string; time: string; seconds: number }[];
  externalUrl?: string;
}

export interface PhotoWork {
  id: string;
  number: string;
  title: string;
  location: string;
  year: string;
  camera: string;
  settings: string;
  image: string;
  aspect: "landscape" | "portrait";
}

export interface GitHubRepo {
  id: string;
  name: string;
  fullName: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  updated: string;
  topics: string[];
  url: string;
}

export interface ExpertiseItem {
  icon: string;
  title: string;
  description: string;
  tags: string[];
  details: string[];
}

export const PROJECTS: Project[] = [
  {
    id: "xzeeofc",
    number: "01",
    bgText: "MARKETING",
    category: "Marketing Agency",
    title: "XZEE",
    shortDesc: "A growth marketing and digital brand strategy agency founded and operated by Krish Singh.",
    fullDesc: "XZEE is a full-service marketing and brand growth agency founded and directed by Krish Singh. Specializing in high-converting campaigns, digital brand identity, social scaling, and bespoke creative strategy for ambitious brands.",
    image: xzeeImg,
    tags: ["Marketing Agency", "Growth Strategy", "Brand Positioning", "Performance Ads"],
    gradientClass: "from-[#1a1219] via-[#0d090f] to-[#0a0a0a]",
    client: "Krish Singh / XZEE Agency",
    year: "2026",
    deliverables: ["Full Brand Strategy", "Growth Marketing Campaigns", "Creative Direction", "High-Converting Landers"],
    highlight: "Helped partner brands achieve 4.8x average ROAS and scaled social reach globally.",
    liveUrl: "https://xzeeofc.ai.studio",
  },
  {
    id: "spendtracker-app",
    number: "02",
    bgText: "SPENDTRACKER",
    category: "Web App",
    title: "Spendtracker App",
    shortDesc: "An intelligent personal finance and cashflow analytics web application.",
    fullDesc: "Spendtracker App is a streamlined expense tracking and financial forecasting application designed to help individuals monitor cash flow, categorize purchases, and identify recurring expenses with zero friction.",
    image: spendTrackerImg,
    tags: ["React", "TypeScript", "Tailwind", "Analytics"],
    gradientClass: "from-[#0f1f17] via-[#0d1410] to-[#0a0a0a]",
    client: "Open Source / GitHub",
    year: "2026",
    deliverables: ["Product Architecture", "Expense Analytics", "Category Breakdown", "GitHub Repository"],
    highlight: "Open source repository available on GitHub.",
    liveUrl: "https://github.com/CROGNIZANT/INSISTOR",
  },
];

export const VIDEOS: VideoWork[] = [
  {
    id: "kinetic-motion-reel",
    number: "01",
    title: "Kinetic Typography & Motion Reel",
    category: "Motion Direction",
    duration: "01:42",
    durationSeconds: 102,
    resolution: "4K · 60fps",
    year: "2026",
    description: "A curated compilation of spatial typography systems, spring-damped UI transitions, and interactive shader studies built for web and commercial launches.",
    thumbnail: videoMotionReelImg,
    chapters: [
      { label: "Editorial Titles", time: "00:00", seconds: 0 },
      { label: "UI Micro-Interactions", time: "00:28", seconds: 28 },
      { label: "WebGL Shaders", time: "01:04", seconds: 64 },
    ],
    externalUrl: "https://www.instagram.com/crognizant?stkn=Y2x2MnJsa2N5MjBi",
  },
  {
    id: "xzee-commercial-film",
    number: "02",
    title: "XZEE Brand Launch Campaign Film",
    category: "Commercial Direction",
    duration: "02:15",
    durationSeconds: 135,
    resolution: "4K · Anamorphic",
    year: "2026",
    description: "Behind-the-scenes direction and final cut of the flagship brand anthem produced by XZEE Agency for emerging streetwear and digital lifestyle labels.",
    thumbnail: videoBrandFilmImg,
    chapters: [
      { label: "Studio Lighting Setup", time: "00:00", seconds: 0 },
      { label: "Gimbal Sequence", time: "00:45", seconds: 45 },
      { label: "Color Grade Breakdown", time: "01:32", seconds: 92 },
    ],
    externalUrl: "https://xzeeofc.ai.studio",
  },
  {
    id: "insistor-product-trailer",
    number: "03",
    title: "FinTech & Product Teaser",
    category: "Product Film",
    duration: "01:18",
    durationSeconds: 78,
    resolution: "4K · 60fps",
    year: "2026",
    description: "Launch film highlighting real-time candlestick execution telemetry, risk-reward mapping, and dark-mode data visualization.",
    thumbnail: videoProductTrailerImg,
    chapters: [
      { label: "Chart Telemetry", time: "00:00", seconds: 0 },
      { label: "Journal Entry Flow", time: "00:24", seconds: 24 },
      { label: "Performance Review", time: "00:52", seconds: 52 },
    ],
    externalUrl: "https://github.com/CROGNIZANT/INSISTOR",
  },
];

export const PHOTOS: PhotoWork[] = [
  {
    id: "concrete-geometry",
    number: "01",
    title: "Golden Hour Concrete Study",
    location: "Chandigarh, India",
    year: "2026",
    camera: "Leica Q2 · 28mm Summilux",
    settings: "f/4.0 · 1/1000s · ISO 100",
    image: photoBrutalistArchImg,
    aspect: "landscape",
  },
  {
    id: "monsoon-sodium",
    number: "02",
    title: "Monsoon Asphalt & Sodium Glow",
    location: "Mumbai, India",
    year: "2026",
    camera: "Sony A7IV · 35mm GM",
    settings: "f/1.8 · 1/160s · ISO 1600",
    image: photoNightStreetImg,
    aspect: "portrait",
  },
  {
    id: "studio-workbench",
    number: "03",
    title: "Midnight Workbench & Field Notes",
    location: "Studio Desk, India",
    year: "2026",
    camera: "Leica M6 · 35mm f/2",
    settings: "f/2.8 · 1/60s · ISO 400",
    image: photoStudioCraftImg,
    aspect: "landscape",
  },
];

export const GITHUB_REPOS: GitHubRepo[] = [
  {
    id: "repo-spendtracker",
    name: "spendtracker-app",
    fullName: "CROGNIZANT/INSISTOR",
    description: "Spendtracker app repository featuring instant category breakdowns, budget pacing, and responsive ledger views.",
    language: "TypeScript",
    stars: 48,
    forks: 11,
    updated: "Updated Oct 2026",
    topics: ["React 19", "TypeScript", "Tailwind CSS", "Analytics"],
    url: "https://github.com/CROGNIZANT/INSISTOR",
  },
  {
    id: "repo-voice-clone",
    name: "voice-clone",
    fullName: "CROGNIZANT/voice-clone",
    description: "Tokenizer-free multilingual text-to-speech and voice cloning system with 48kHz audio synthesis, LoRA fine-tuning, and Gradio WebUI.",
    language: "Python",
    stars: 1,
    forks: 0,
    updated: "Updated Dec 2026",
    topics: ["Python", "Text-to-Speech", "Voice Cloning", "Gradio"],
    url: "https://github.com/CROGNIZANT/voice-clone",
  },
  {
    id: "repo-mt-manager",
    name: "MT-Manager",
    fullName: "CROGNIZANT/MT-Manager",
    description: "Privacy-focused Android APK build of MT Manager 2.14.5 with English localization and all telemetry and analytics SDKs stripped.",
    language: "Android APK",
    stars: 1,
    forks: 0,
    updated: "Updated Dec 2026",
    topics: ["Android", "APK", "Privacy", "Smali"],
    url: "https://github.com/CROGNIZANT/MT-Manager",
  },
  {
    id: "repo-insistor",
    name: "INSISTOR",
    fullName: "CROGNIZANT/INSISTOR",
    description: "Digital platform and creative execution lab engineered for high-performance web applications and experimental interactive design systems.",
    language: "TypeScript",
    stars: 0,
    forks: 0,
    updated: "Updated Dec 2026",
    topics: ["React", "TypeScript", "Tailwind", "Motion"],
    url: "https://github.com/CROGNIZANT/INSISTOR",
  },
];

export const EXPERTISE_LIST: ExpertiseItem[] = [
  {
    icon: "‹/›",
    title: "Creative Development",
    description: "Building fast, responsive and scalable websites with modern frontend technologies.",
    tags: ["HTML", "CSS", "JavaScript", "TypeScript"],
    details: [
      "Semantic, accessible HTML markup with zero layout shift",
      "Modular component architectures in React and Next.js",
      "Ultra-optimized asset delivery and sub-second load times",
      "Clean CSS layouts using Tailwind, flexbox, and CSS grid"
    ]
  },
  {
    icon: "✦",
    title: "Motion & Interaction",
    description: "Turning static interfaces into expressive experiences through meaningful, purposeful animation.",
    tags: ["GSAP", "Lenis", "Motion", "Physics"],
    details: [
      "Spring-damped gestures and micro-interactions (<=200ms)",
      "Continuous smooth scrolling and section pacing",
      "SVG morphing, path drawing, and scroll-linked timelines",
      "Strict compositor-only transforms for silky 60fps / 120fps output"
    ]
  },
  {
    icon: "◐",
    title: "UI / UX Design",
    description: "Creating clean interfaces with strong hierarchy, usability and a distinctive personality.",
    tags: ["Figma", "Layout", "Typography", "Systems"],
    details: [
      "Typographic pairing and mathematical type scales",
      "High-contrast editorial layouts and spatial tension",
      "Responsive design systems from 360px mobile to 2560px ultra-wide",
      "Zero-pill metadata discipline and human-first readability"
    ]
  },
  {
    icon: "↗",
    title: "Day Trading",
    description: "Active intraday market execution built on price action, disciplined risk management, and structured trade planning.",
    tags: ["Price Action", "Order Flow", "Risk", "Journal"],
    details: [
      "Intraday market structure analysis, liquidity levels, and key session setups",
      "Strict position sizing, asymmetric risk-reward targets, and drawdown limits",
      "Consistent execution discipline guided by rule-based trading plans",
      "Post-session trade journaling, review metrics, and performance refinement"
    ]
  },
];
