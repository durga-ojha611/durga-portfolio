// ============================================================
// portfolioData.js — Centralized configuration for Durga's Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

export const personalInfo = {
  name: "Durga",
  firstName: "Durga",
  brandName: "Durga",
  title: "Full Stack Developer (Next.js | React | Node.js | Laravel)",
  location: "Delhi, India",
  phone: "+91 9311041261",
  emails: {
    primary: "d88177600@gmail.com",
    secondary: "",
  },
  summary:
    "Full Stack Developer experienced in building and deploying complete web products with Next.js, React, Node.js and Laravel. Track record of leading a frontend team at Youth United Council of India, delivering 3 production client websites end-to-end at Appfinz Technology (Baksuaa, DailyCatch, Yongoy), and architecting a full-stack food delivery platform. Strong focus on clean code, security, and clear communication.",
  resumeUrl: "/durgaResume.pdf",
};

export const socialLinks = {
  github: "https://github.com/durga-ojha611",
  linkedin: "https://linkedin.com/in/durga-ojha-752327322",
  website: "https://www.asiauniversityrankings.com/",
};

export const heroContent = {
  greeting: "Hi, I'm Durga",
  titleHighlight: "Full Stack Developer",
  subtitle:
    "I build fast, scalable applications using the MERN Stack and Next.js with a strong focus on AI integration.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:d88177600@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Durga,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/durgaResume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Durga</span>, a passionate Full Stack Developer based in Delhi, India. I craft clean, functional, and scalable web applications powered by the MERN stack and Next.js.`,
  techStack: ["Next.js", "React.js", "MERN Stack"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world applications",
  description:
    "I follow a structured, creative, and highly technical approach to turn ideas into robust full-stack applications.",
  cards: [
    {
      number: "01",
      title: "Research & Planning",
      text: "I start by understanding goals, user requirements, and technical constraints to lay a rock-solid foundation for the project.",
    },
    {
      number: "02",
      title: "Architecture & Design",
      text: "Crafting clean architecture and designing intuitive interfaces that guarantee an engaging and accessible user experience.",
    },
    {
      number: "03",
      title: "Development",
      text: "Building scalable backends and responsive frontends using modern tech stacks like Next.js, Node.js, and MongoDB.",
    },
    {
      number: "04",
      title: "Optimization & Deploy",
      text: "Rigorous testing, SEO/LCP optimization, and seamless deployment to cloud infrastructure.",
    },
  ],
  endText: "Ready to ship!",
};

export const technicalSkills = {
  categories: [
    {
      title: "Languages & Frontend",
      skills: [
        { name: "JavaScript", level: 90 },
        { name: "React.js", level: 90 },
        { name: "Next.js (SSR)", level: 85 },
        { name: "Tailwind CSS", level: 90 },
        { name: "HTML5 / CSS3", level: 95 },
      ],
    },
    {
      title: "Backend & Databases",
      skills: [
        { name: "Node.js", level: 85 },
        { name: "Express.js", level: 85 },
        { name: "PHP / Laravel", level: 85 },
        { name: "MongoDB (Atlas)", level: 85 },
        { name: "MySQL", level: 80 },
        { name: "Redis", level: 80 },
        { name: "REST APIs", level: 90 },
      ],
    },
    {
      title: "AI & ML Integration",
      skills: [
        { name: "OpenAI API", level: 85 },
        { name: "TensorFlow.js", level: 80 },
        { name: "Semantic Search", level: 85 },
        { name: "Google Gen AI", level: 80 },
      ],
    },
    {
      title: "Tools & Deployment",
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "Docker", level: 75 },
        { name: "CI/CD", level: 80 },
        { name: "Vercel / Render", level: 85 },
      ],
    },
    {
      title: "Security & Auth",
      skills: [
        { name: "JWT Auth", level: 85 },
        { name: "Passport.js", level: 80 },
        { name: "App Security", level: 80 },
      ],
    },
    {
      title: "Problem Solving",
      skills: [
        { name: "Data Structures", level: 85 },
        { name: "Algorithms (Java)", level: 85 },
        { name: "System Design", level: 80 },
        { name: "LCP & SEO Opt.", level: 85 },
      ],
    },
  ],
};

// Experience (formerly Internships)
export const experienceList = [
  {
    organization: "Appfinz Technology, Delhi",
    role: "Full Stack Developer | Web & E-commerce Development",
    duration: "Aug 2026 – Nov 2026",
    skills: [
      "Delivered 3 production websites end to end, from planning to deployment: Baksuaa, DailyCatch, Yongoy.",
      "Built responsive Next.js and React interfaces with reusable components.",
      "Developed PHP and Laravel backends: routes, controllers, database modules, and REST APIs.",
      "Worked directly with clients, confirming requirements and reporting progress clearly.",
      "Collaborated via Git and code reviews; delivered all tasks on schedule."
    ],
    tech: ["Next.js", "React.js", "PHP", "Laravel", "REST APIs", "Git / GitHub"],
  },
  {
    organization: "Youth United Council of India (YUCI), Chennai",
    role: "Lead Frontend Developer | Asian University Ranking System",
    duration: "May 2026 – Jul 2026",
    skills: [
      "Led the frontend team to build the core UI of the ranking platform from scratch.",
      "Built ranking factors, methodology, events & awards, and university comparison matrix.",
      "Owned admin ecosystem: university self-serve portal, membership panel, and content tools.",
      "Managed Vercel deployment and handed the codebase to the official company repository.",
      "Presented UI/UX decisions to founders; ran Git workflows and code reviews."
    ],
    tech: ["Next.js", "React.js", "FastAPI", "Docker", "Vercel", "Git / GitHub"],
  },
];

// Achievements (formerly Leadership)
export const achievementsList = [
  {
    title: "1st Position, College Tech Fest",
    description:
      "Built and presented a full web project to judges under time pressure.",
    role: "Winner",
    badge: "Achievement",
  },
  {
    title: "National-Level Hackathons",
    description:
      "Competed in 5+ national-level hackathons — ranked 13th nationwide with a blockchain expense-splitting app.",
    role: "Competitor",
    badge: "Hackathon",
  },
  {
    title: "Space-Tech Aggregator",
    description:
      "Architected a Space-Tech Aggregator — consolidated NASA and ISRO datasets into a single queryable API.",
    role: "Backend Architect",
    badge: "Project",
  },
];

export const softSkillsList = [
  {
    name: "Problem Solving",
    icon: "🧩",
    desc: "Breaking down complex engineering tasks into clean, logical, and modular pieces.",
  },
  {
    name: "Team Leadership",
    icon: "👑",
    desc: "Led the frontend team, guided teammates, and kept the main branch stable under pressure.",
  },
  {
    name: "Debugging",
    icon: "🐛",
    desc: "Served as lead debugger across projects, resolving UI glitches, console warnings, and merge conflicts.",
  },
  {
    name: "Performance Optimization",
    icon: "⚡",
    desc: "Optimized Next.js Image components for Largest Contentful Paint (LCP) across projects.",
  },
  {
    name: "Adaptability",
    icon: "🌟",
    desc: "Quick to integrate new technologies like TensorFlow.js, OpenAI embeddings, and Supabase.",
  },
];

export const projects = [
  {
    id: "aur",
    number: "01",
    badge: "🚀 Live Platform",
    title: "AUR — Asia University Rankings",
    description:
      "Led AUR end-to-end — a university ranking platform indexing 994 institutions across 43 countries. Built the Rankings Engine, Institution Directory, and Comparison Matrix from scratch with a responsive Next.js UI backed by FastAPI routes, Dockerized on Render and deployed on Vercel.",
    techTags: ["Next.js", "FastAPI", "Docker", "Render", "Vercel", "Comparison Matrix"],
    images: [
      "/projects/aur1.png",
      "/projects/aur2.png",
      "/projects/aur3.png",
    ],
    links: {
      demo: "https://www.asiauniversityrankings.com/",
    },
    isFlagship: true,
  },
  {
    id: "baksuaa",
    number: "02",
    badge: "🚀 Live Platform",
    title: "Baksuaa — Indian Ethnic Wear Storefront",
    description:
      "Full-featured Indian ethnic wear e-commerce storefront showcasing curated collections across Festive Edits, Co-Ord Sets, Anarkali & Suit Sets, and Sarees. Built with editorial hero sliders, New Arrivals quick-add cards, wishlist and shopping bag state, sale pricing, and direct WhatsApp customer support.",
    techTags: ["E-Commerce", "React", "Next.js", "Tailwind CSS", "Responsive UI"],
    images: [
      "/projects/baksua1.png",
      "/projects/baksua2.png",
      "/projects/baksua3.png",
    ],
    links: {
      demo: "https://baksuaa.com/",
    },
    isFlagship: false,
  },
  {
    id: "dailycatch",
    number: "03",
    badge: "🚀 Live Platform",
    title: "Daily Catch — Fresh Seafood & Meat Delivery",
    description:
      "Built with PHP & Laravel, an online fresh seafood and meat delivery storefront featuring instant catalog search, store location switching, OTP-based customer authentication, category browsing across Sea Fish, Freshwater Fish, Prawns, and Crabs, same-day delivery slot scheduling, and WhatsApp order support.",
    techTags: ["PHP", "Laravel", "E-Commerce", "OTP Auth", "Storefront UI"],
    images: [
      "/projects/dailycatch1.png",
      "/projects/dailycatch2.png",
    ],
    links: {
      demo: "https://dailycatchfishshop.com/",
    },
    isFlagship: false,
  },
  {
    id: "yongoy",
    number: "04",
    badge: "🚀 Live Platform",
    title: "Yongoy — Cleaning Services & Price Estimator",
    description:
      "Built with PHP & Laravel, a commercial and residential cleaning services platform serving Delhi NCR with segmented service catalogs for Offices, Clinics, Cloud Kitchens, and PGs. Includes online booking flows, customer login, and an interactive 3-step Instant Price Estimator.",
    techTags: ["PHP", "Laravel", "Service Platform", "Price Estimator", "Booking Flow"],
    images: [
      "/projects/yongoy1.png",
      "/projects/yongoy2.png",
      "/projects/yongoy3.png",
    ],
    links: {
      demo: "https://yongoy.com/",
    },
    isFlagship: false,
  },
];

export const certificates = {
  featured: [
    {
      name: "Data Science & Generative AI",
      issuer: "ESS Institute (Compasur Edtech Pvt Ltd)",
      icon: "🤖",
      url: "/data_science_certificate.jpg",
    },
    {
      name: "Alpha (DSA with Java)",
      issuer: "Apna College",
      icon: "🎓",
      url: "/certificate-sigma-40-dsa-67f7d79f6183f55a0c0f6bc6 (1).pdf",
    },
    {
      name: "Programming in Java",
      issuer: "NPTEL",
      icon: "☕",
    },
  ],
  // Link to the DSA certificate PDF served from public folder
  viewAllUrl: "/certificate-sigma-40-dsa-67f7d79f6183f55a0c0f6bc6 (1).pdf",
};

export const education = {
  degree: "Bachelor of Computer Applications",
  institution: "Govt. College Bahadurgarh",
  cgpa: "9.13",
  graduation: "Expected 08/2028",
  twelfth: {
    level: "Senior Secondary",
    school: "Sarvodaya Kanya Vidyalaya Qutubgarh",
    subject: "Class XII",
    cgpa: "9.12",
    year: "2024",
  },
};

export const footerContent = {
  taglines: [
    "Full Stack Development",
    "MERN Stack · Next.js",
    "AI-Powered Applications",
  ],
  credential: "BCA · CGPA 9.13",
  copyright: `© ${new Date().getFullYear()} Durga | Built with React`,
};

// EmailJS Configuration
// Set VITE_EMAILJS_* environment variables in a .env file to enable
export const emailjsConfig = {
  serviceId:
    import.meta.env?.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId:
    import.meta.env?.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey:
    import.meta.env?.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
