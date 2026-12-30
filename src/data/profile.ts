export interface WorkExperience {
  role: string;
  company: string;
  period: string;
  badge?: string;
  description: string;
  achievements: string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
  description: string;
  highlights?: string[];
}

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  description: string;
  url?: string;
  credentialLabel?: string;
}

export const profile = {
  name: "Cesya Apridita",
  title: "Junior Full-Stack Developer",
  headline: "Full-Stack Developer, Google Student Ambassador & Photographer",
  ambassadorRole: "Google Student Ambassador",
  bio: "Junior Full-Stack Developer & Google Student Ambassador with hands-on experience shipping 5+ real-world software projects—from healthcare management platforms and data warehouse solutions to enterprise asset systems. I craft scalable web applications with Next.js, Golang, Laravel, and MySQL, while capturing visual stories through photography.",
  email: "c.apridita@gmail.com",
  phone: "+62 821-1145-4423",
  location: "Bojong Gede, Bogor, West Java, Indonesia",
  linkedin: "https://linkedin.com/in/cesya-apridita",
  github: "https://github.com/Kaesc",
  image: "/images/Kaesybau.jpg",
  cvUrl: "/CesyaApridita_Resume.pdf",
  stats: [
    { label: "Production Projects", value: "5+" },
    { label: "RESTful APIs Built", value: "20+" },
    { label: "Community Role", value: "Google Student Ambassador" },
  ],
  about: {
    title: "Building Meaningful Software & Communities",
    description:
      "I'm a Full-Stack Developer passionate about turning complex operational needs into clean, reliable digital products. Across my internship and current role at PT. Ciptadra Softindo, I've built healthcare management modules, data warehousing pipelines, and secure Golang/Next.js applications. Beyond code, I serve as a Google Student Ambassador—empowering fellow students to explore modern technology—and express my creative eye through portrait and landscape photography.",
    interests: [
      "Full-Stack Development",
      "Healthcare Technology",
      "Data Warehousing",
      "Developer Communities",
      "Photography",
      "UI/UX Design",
    ],
  },
  workExperience: [
    {
      role: "Google Student Ambassador",
      company: "Google",
      period: "2025 - Present",
      badge: "Community Leadership",
      description:
        "Representing Google within the student community to foster technical growth, collaboration, and awareness of Google's developer ecosystem.",
      achievements: [
        "Advocating for modern developer tools, cloud technologies, and AI literacy among students",
        "Bridging students with Google tech communities, events, and learning resources",
        "Supporting peer-to-peer knowledge sharing and collaborative tech initiatives",
      ],
    },
    {
      role: "Junior Web Developer",
      company: "PT. Ciptadra Softindo",
      period: "April 2026 - Present",
      badge: "Full-Time",
      description:
        "Developing and maintaining production healthcare management modules and backend services.",
      achievements: [
        "Developed responsive healthcare management modules, including Medical Equipment Management, Healthcare Workforce Management, and Posyandu Information System",
        "Designed and maintained 20+ RESTful API endpoints supporting frontend-backend communication and system integration",
        "Contributed to scalable healthcare applications using Next.js, Golang, and MySQL",
      ],
    },
    {
      role: "Full-Stack Web Developer Intern",
      company: "PT. Ciptadra Softindo",
      period: "June 2025 - October 2025",
      badge: "Internship",
      description:
        "Collaborated across full-stack, backend API, and data warehouse initiatives for enterprise and healthcare clients.",
      achievements: [
        "Collaborated with a development team to design and build an Asset Management System using Next.js, Golang, Laravel, and MySQL",
        "Analyzed, developed, and validated Data Warehouse solutions for DataWarehouse Depok Forecast to support data-driven decision-making",
        "Developed backend services and 20+ RESTful APIs in Golang with JWT-based authentication and authorization",
        "Led UI design and implementation for Ciptalife Hospital Management System modules including Radiology, Ophthalmology, and ENT",
      ],
    },
  ] as WorkExperience[],
  education: [
    {
      degree: "Bachelor of Informatics Engineering",
      school: "Universitas Indraprasta PGRI (Unindra)",
      period: "Aug 2026 - Present",
      description:
        "Undergraduate program in Informatics Engineering covering software engineering, algorithms, and computer systems.",
    },
    {
      degree: "Software Engineering",
      school: "Wirabuana Vocational High School",
      period: "July 2023 - May 2026",
      description:
        "Specialization in Software Engineering with a strong focus on modern web development, relational databases, and real-world software architecture.",
      highlights: [
        "Web Development & Full-Stack Architecture",
        "Database Systems & Data Warehousing",
        "Software Engineering Principles",
      ],
    },
  ] as Education[],
  certificates: [
    {
      title: "EF SET English Certificate",
      issuer: "EF Standard English Test (EF SET)",
      date: "2026",
      description:
        "Internationally recognized English proficiency certification aligned with the CEFR framework.",
      url: "https://drive.google.com/file/d/1CbyVMicJbIYAgI4JB2xttMNTLpGGI7D7/view?usp=drive_link",
      credentialLabel: "View Certificate",
    },
    {
      title: "Full-Stack Web Development Internship",
      issuer: "PT. Ciptadra Softindo",
      date: "October 2025",
      description:
        "Completed intensive full-stack engineering internship delivering production healthcare, asset management, and data warehouse systems.",
    },
  ] as Certificate[],
};
