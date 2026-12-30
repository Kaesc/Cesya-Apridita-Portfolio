export interface Project {
  id: string;
  category: 'software' | 'photography';
  title: string;
  shortDescription: string;
  fullDescription: string;
  technologies?: string[];
  image?: string;
  images?: string[];
  githubUrl?: string;
  liveUrl?: string;
  period?: string;
  highlights?: string[];
}

export const projects: Project[] = [
  // Software Projects
  {
    id: "healthcare-workforce",
    category: "software",
    title: "Ciptalife Hospital Management",
    shortDescription:
      "Hospital management system with clinical modules, WebSocket real-time updates, SATUSEHAT, and BPJS integration.",
    fullDescription:
      "Full-stack hospital management system developed at PT. Ciptadra Softindo. Covers clinical modules including Radiology, Ophthalmology (Eye Clinic), and ENT, backed by Golang RESTful APIs, WebSocket real-time features, JWT auth, and integration with SATUSEHAT and BPJS.",
    technologies: ["Next.js", "Golang", "MySQL", "WebSocket", "SATUSEHAT", "BPJS", "JWT"],
    image: "/images/projects/ciptalife.png",
    period: "June 2025 - Present",
    highlights: [
      "Integrated with SATUSEHAT and BPJS healthcare APIs",
      "Real-time updates powered by WebSocket",
      "Clinical UI modules for Radiology, Ophthalmology, and ENT",
      "20+ Golang RESTful API endpoints with JWT authentication",
    ],
  },
  {
    id: "datawarehouse",
    category: "software",
    title: "DataWarehouse Depok Forecast",
    shortDescription:
      "Data warehousing and forecasting platform supporting city-scale analytics and decision-making.",
    fullDescription:
      "Analyzed, developed, and validated a data warehouse solution for Depok city datasets with integrated forecasting capabilities. Aggregates multi-source data through structured ETL workflows to power business reporting and data-driven urban planning.",
    technologies: ["MySQL", "Data Warehousing", "Laravel"],
    image: "/images/projects/dw.jpeg",
    period: "2025",
    highlights: [
      "Structured ETL pipeline design and data validation",
      "Multi-source dataset integration and schema modeling",
      "Integrated forecasting models for trend analysis",
      "Interactive analytics dashboard for stakeholder reporting",
    ],
  },
  {
    id: "asset-management",
    category: "software",
    title: "Asset Management System",
    shortDescription:
      "Enterprise resource tracking platform with lifecycle, depreciation, and maintenance workflows.",
    fullDescription:
      "Built collaboratively at PT. Ciptadra Softindo to streamline organizational asset tracking across multiple departments. Covers asset registration, location history, automated depreciation calculations, and preventive maintenance scheduling.",
    technologies: ["Next.js", "Golang", "Laravel", "MySQL"],
    image: "/images/projects/assetmaagament.png",
    period: "2025",
    highlights: [
      "Multi-department asset inventory and location tracking",
      "Automated depreciation calculation engine",
      "QR code-based asset identification workflow",
      "Scheduled maintenance tracking and alerts",
    ],
  },
  {
    id: "posyandu-system",
    category: "software",
    title: "Posyandu Information System",
    shortDescription:
      "Community health management platform for maternal, child, and immunization tracking.",
    fullDescription:
      "Digital platform designed to modernize Posyandu (integrated community health post) operations in Indonesia. Enables healthcare workers to manage maternal and child health records, immunization schedules, and nutritional monitoring efficiently.",
    technologies: ["Laravel", "MySQL", "Bootstrap"],
    image: "/images/projects/posy.jpeg",
    period: "2025 - 2026",
    highlights: [
      "Maternal and child health record management",
      "Immunization schedule and reminder tracking",
      "Nutritional growth monitoring dashboard",
      "Streamlined community health reporting",
    ],
  },
  {
    id: "cms",
    category: "software",
    title: "Enterprise Content Management System",
    shortDescription:
      "Flexible multi-platform CMS with versioning, role-based access, and SEO tools.",
    fullDescription:
      "Full-stack content management platform engineered for publishing and governing digital content across multiple channels. Features revision history, granular role-based access control, multi-language support, and built-in SEO utilities.",
    technologies: ["Next.js", "Golang", "MySQL"],
    image: "/images/projects/hainick.png",
    period: "2025",
    highlights: [
      "Content versioning and audit history",
      "Granular role-based access control (RBAC)",
      "Multi-language content publishing workflow",
      "Built-in SEO metadata optimization tools",
    ],
  },
  {
    id: "langkahmu",
    category: "software",
    title: "LangkahMu",
    shortDescription:
      "Real-time social media web application for sharing moments, stories, and direct messages.",
    fullDescription:
      "Full-stack social networking application built for sharing everyday moments and connecting with friends. Supports real-time feeds, 24-hour stories, interactive likes and comments, user profiles, and instant direct messaging over WebSockets.",
    technologies: ["Next.js", "Golang", "MySQL", "RESTful API", "WebSocket"],
    image: "/images/projects/langkahmuw.png",
    period: "2025",
    highlights: [
      "Real-time feed updates and instant notifications",
      "24-hour ephemeral story sharing",
      "WebSocket-powered direct messaging",
      "Interactive engagement with likes, comments, and follows",
    ],
  },

  // Photography Projects
  {
    id: "portrait-series-1",
    category: "photography",
    title: "Urban Portraits",
    shortDescription: "Candid portrait photography capturing authentic urban expressions.",
    fullDescription:
      "A portrait photography series focused on natural expressions and unscripted moments across urban settings, balancing ambient lighting with intentional composition.",
    image: "/images/photography/WhatsApp Image 2025-08-19 at 18.24.59_c2c4ad8e.jpg",
    period: "2025",
  },
  {
    id: "portrait-series-2",
    category: "photography",
    title: "Natural Light Portraits",
    shortDescription: "Exploring depth and emotion through soft natural lighting.",
    fullDescription:
      "Portrait series studying the interplay of natural light and shadow to bring out subtle emotion, texture, and visual depth.",
    image: "/images/photography/WhatsApp Image 2025-08-19 at 18.25.04_589ae38d.jpg",
    period: "2025",
  },
  {
    id: "portrait-series-3",
    category: "photography",
    title: "Street Portraits",
    shortDescription: "Documentary-style street portraits rooted in everyday storytelling.",
    fullDescription:
      "Street portrait collection capturing genuine human moments in motion, emphasizing narrative through candid framing and environmental context.",
    image: "/images/photography/WhatsApp Image 2025-08-19 at 18.25.04_6b4d43fc.jpg",
    period: "2025",
  },
  {
    id: "portrait-series-4",
    category: "photography",
    title: "Minimalist Portraits",
    shortDescription: "Clean, minimalist framing that puts focus on form and expression.",
    fullDescription:
      "Minimalist portrait compositions stripping away visual noise to highlight subject posture, tone, and quiet expression.",
    image: "/images/photography/WhatsApp Image 2025-08-19 at 18.25.04_a9eef057.jpg",
    period: "2025",
  },
  {
    id: "portrait-series-5",
    category: "photography",
    title: "Environmental Portraits",
    shortDescription: "Subjects photographed within their natural surroundings.",
    fullDescription:
      "Environmental portraiture connecting people with the spaces they inhabit, blending location storytelling with personal character.",
    image: "/images/photography/WhatsApp Image 2025-08-19 at 18.25.05_ba6891d3.jpg",
    period: "2025",
  },
  {
    id: "portrait-series-6",
    category: "photography",
    title: "Lifestyle Portraits",
    shortDescription: "Warm, documentary-inspired everyday lifestyle photography.",
    fullDescription:
      "Lifestyle portrait series documenting relaxed, authentic everyday scenes with a blend of editorial and documentary techniques.",
    image: "/images/photography/WhatsApp Image 2025-08-19 at 18.25.05_cf5763b9.jpg",
    period: "2025",
  },
  {
    id: "landscape-series-1",
    category: "photography",
    title: "Natural Landscapes",
    shortDescription: "Atmospheric landscapes celebrating light, scale, and nature.",
    fullDescription:
      "Landscape photography series capturing the quiet grandeur of natural environments, emphasizing golden-hour light, layered depth, and composition.",
    image: "/images/photography/DSC_0049_blurred.jpg",
    period: "2025",
  },
  {
    id: "landscape-series-2",
    category: "photography",
    title: "Scenic Vistas",
    shortDescription: "Wide-angle compositions showcasing expansive outdoor horizons.",
    fullDescription:
      "Wide-angle scenic photography highlighting sweeping horizons, natural textures, and a strong sense of atmosphere and scale.",
    image: "/images/photography/IMG_6638.jpg",
    period: "2025",
  },
];

export const softwareProjects = projects.filter((p) => p.category === 'software');
export const photographyProjects = projects.filter((p) => p.category === 'photography');
