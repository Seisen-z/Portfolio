export interface PersonalInfo {
  name: string;
  role: string;
  tagline: string;
  bioShort: string;
  bioFull: string;
  avatarUrl: string;
  resumeUrl: string;
  socials: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    facebook?: string;
    telegram?: string;
    discord?: string;
    email?: string;
  };
  stats: {
    label: string;
    value: string;
  }[];
}

export interface SkillCategory {
  categoryName: string;
  skills: {
    name: string;
    level?: number; // Optional proficiency out of 100
    icon?: string; // Optional icon name reference
  }[];
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
  location: string;
  description: string;
  highlights: string[];
  tags: string[];
}

export interface Project {
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  imageUrl: string;
  gallery?: string[];
  featured: boolean;
  mobileApp?: boolean;
}

export interface ContactInfo {
  email: string;
  phone?: string;
  address?: string;
  messagePlaceholder?: string;
}

export interface PortfolioData {
  personalInfo: PersonalInfo;
  skillCategories: SkillCategory[];
  experiences: Experience[];
  projects: Project[];
  contact: ContactInfo;
}

export const portfolioData: PortfolioData = {
  personalInfo: {
    name: "Zandrix Jan Pongos",
    role: "Full-Stack Developer & Software Engineer",
    tagline: "Building high-performance applications, interactive web spaces, and custom software logic.",
    bioShort: "Creative software engineer specializing in responsive web applications, custom Roblox scripting, and interactive layouts.",
    bioFull: "I am a full-stack engineer and software creator focused on building visual web spaces and custom automation tools. I build cross-platform desktop interfaces using Tauri and Rust, write custom UI frameworks for Roblox in Luau, and design modern, responsive React and Next.js websites. My work focuses on exploring new ideas, designing clean user flows, and shipping logic that works flawlessly.",
    avatarUrl: "/images/portrait.png",
    resumeUrl: "/PONGOS_RESUME.pdf",
    socials: {
      github: "https://github.com/Seisen88",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      facebook: "https://www.facebook.com/ZJAN04/",
      telegram: "https://t.me/",
      discord: "https://discord.gg/",
      email: "zandrixjanpongos46@gmail.com",
    },
    stats: [
      { label: "Experience Level", value: "Entry" },
      { label: "Completed Projects", value: "10+" },
      { label: "Happy Clients", value: "2+" },
    ],
  },
  skillCategories: [
    {
      categoryName: "Languages & Frameworks",
      skills: [
        { name: "React", level: 90, icon: "ReactIcon" },
        { name: "Next.js", level: 92, icon: "NextIcon" },
        { name: "Luau", level: 85, icon: "LuaIcon" },
        { name: "Python", level: 88, icon: "PythonIcon" },
        { name: "PHP", level: 80, icon: "PhpIcon" },
        { name: "C#", level: 35, icon: "CsharpIcon" },
      ],
    },
    {
      categoryName: "Platforms & Design",
      skills: [
        { name: "Android", level: 85, icon: "AndroidIcon" },
        { name: "Canva", level: 90, icon: "CanvaIcon" },
        { name: "TypeScript", level: 88 },
        { name: "Tailwind CSS", level: 95 },
        { name: "Roblox Studio", level: 58, icon: "RobloxIcon" },
      ],
    },
  ],
  experiences: [
    {
      company: "Self-Employed",
      role: "Freelance Full-Stack Developer",
      duration: "March 2026",
      location: "Remote",
      description: "Developed client websites and delivered full project cycles from requirements gathering to deployment.",
      highlights: [
        "Delivered an icon library platform with customizable icons for a client.",
        "Built an architectural thesis portfolio featuring interactive floor plans and construction timelines.",
        "Collaborated directly with clients to gather requirements, iterate on feedback, and meet deadlines.",
      ],
      tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "PHP"],
    },
    {
      company: "University of St. La Salle – Guidance Office",
      role: "University Intern",
      duration: "January 2026 – May 2026",
      location: "Bacolod City, Philippines",
      description: "Supported daily operations of the Guidance Office through data management and technical maintenance.",
      highlights: [
        "Encoded and managed enrollment records for incoming students, including intake interview data and university profile information.",
        "Monitored and maintained counselors' workstations, performing PC debugging and troubleshooting to ensure uninterrupted daily operations.",
      ],
      tags: ["Technical Support", "Data Management", "PC Troubleshooting"],
    },
    {
      company: "Self-Employed",
      role: "Freelance Network Technician",
      duration: "2021 – Present",
      location: "Bacolod City, Philippines",
      description: "Installed and configured network infrastructure for residential clients across Bacolod.",
      highlights: [
        "Installed fiber optic internet connections across residential areas, running and terminating cables from ISP drop points to individual homes.",
        "Configured and deployed point-to-point wireless links using Ubiquiti Gen2 and Gen3 antennas to extend network connectivity between locations.",
      ],
      tags: ["Fiber Optic", "Ubiquiti", "Networking", "P2P Wireless"],
    },
  ],
  projects: [
    {
      title: "Reiya Account Manager",
      description: "A Windows desktop application built with Tauri and React for managing multiple Roblox accounts. Features secure credential storage, real-time session monitoring, and an analytics dashboard with charts.",
      techStack: ["Tauri", "Rust", "React", "TypeScript", "Tailwind CSS", "Recharts", "Vite"],
      githubUrl: "https://github.com/Seisen88/ReiyaAccountManager",
      demoUrl: "",
      imageUrl: "/images/reiya_acm_dashboard.png",
      gallery: [
        "/images/reiya_acm_dashboard.png",
        "/images/reiya_acm_accounts.png",
        "/images/reiya_acm_theme.png",
      ],
      featured: true,
    },
    {
      title: "Viri Authenticator",
      description: "A TOTP-based mobile authenticator app built with React Native and Expo. Generates time-sensitive one-time passwords for two-factor authentication, with biometric lock and QR code account setup.",
      techStack: ["React Native", "Expo", "TypeScript", "expo-local-authentication", "expo-secure-store", "otpauth"],
      githubUrl: "https://github.com/Seisen88/Viri-Authenticator",
      demoUrl: "",
      imageUrl: "/images/viri_onboarding.png",
      gallery: [
        "/images/viri_onboarding.png",
        "/images/viri_home.png",
        "/images/viri_settings.png",
      ],
      featured: true,
      mobileApp: true,
    },
    {
      title: "Binhi",
      description: "A capstone seed management system and analytical feedback control platform for Negros farmers. Features a web app for cooperative officers (seed inventory, monitoring, allocation analytics, farmer feedback) and a mobile app for farmers (seed requests, harvest report submission, real-time tracking, and notifications).",
      techStack: ["PHP", "JavaScript", "Flutter", "MySQL", "REST API"],
      githubUrl: "https://github.com/Seisen88",
      demoUrl: "",
      imageUrl: "/images/binhi_web1.png",
      gallery: [
        "/images/binhi_web1.png",
        "/images/binhi_web2.png",
        "/images/binhi_web3.png",
        "/images/binhi_web4.png",
        "/images/binhi_web5.png",
        "/images/binhi_mobile1.jpg",
        "/images/binhi_mobile2.jpg",
        "/images/binhi_mobile3.jpg",
      ],
      featured: false,
    },
    {
      title: "Reiya Library",
      description: "A gaming application hub providing a curated list of games from platforms like Steam, Epic, and Ubisoft that players might not be able to afford, offering access to 12+ games.",
      techStack: ["Tauri", "Rust", "Electron", "React", "TypeScript", "Tailwind CSS", "Client-Server Logic"],
      githubUrl: "https://github.com/Seisen88/Reiya-Game-Library",
      demoUrl: "https://reiyaa.vercel.app/",
      imageUrl: "/images/reiya_landing.png",
      gallery: [
        "/images/reiya_landing.png",
        "/images/reiya_home.png",
        "/images/reiya_client.png",
        "/images/reiya_catalogue.png",
        "/images/reiya_detail.png"
      ],
      featured: true,
    },
    {
      title: "Vectra",
      description: "A website for browsing custom vector icons and performing common file and format conversions. It features a unique design library, built-in conversion utilities, and offers a public REST API so that other programming languages can easily fetch and reuse the custom icons and logos.",
      techStack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "REST API", "Vector Design"],
      githubUrl: "https://github.com/Seisen88/Iconversion",
      demoUrl: "https://vectraa.vercel.app/",
      imageUrl: "/images/vectra_icons.png",
      gallery: [
        "/images/vectra_icons.png",
        "/images/vectra_conversion.png"
      ],
      featured: true,
    },
    {
      title: "Seisen Premium",
      description: "A website where users can learn about the Seisen Hub script, its supported games list, active feature updates, loader copy commands, and access key details.",
      techStack: ["Luau", "Roblox Studio", "UI/UX Design", "Canva", "Memory Sandboxes"],
      githubUrl: "https://github.com/Seisen88/Seisen-Premium",
      demoUrl: "https://seisen.vercel.app/",
      imageUrl: "/images/seisen_landing.png",
      gallery: [
        "/images/seisen_landing.png",
        "/images/seisen_hub.png",
        "/images/seisen_access.png"
      ],
      featured: false,
    },
    {
      title: "Seisen UI Library",
      description: "A reusable UI library for Roblox script developers. It provides ready-to-use, modern script windows, visual UI components, and integrated backend script logic.",
      techStack: ["Luau", "Roblox Studio", "Roblox UI/UX", "Scripting Interface", "Documentation Website"],
      githubUrl: "https://github.com/Seisen88/Seisen-Library",
      demoUrl: "https://seisenui.vercel.app/",
      imageUrl: "/images/seisenui_getting_started.png",
      gallery: [
        "/images/seisenui_getting_started.png",
        "/images/seisenui_template.png",
        "/images/seisenui_structuring.png"
      ],
      featured: false,
    },
    {
      title: "Discord Bot Dashboard",
      description: "A central web control panel for configuring and monitoring a custom Discord auto-moderator bot. The bot features moderation tools for spam, scam links, and server safety, includes custom fan games, and provides a configuration module to customize and schedule announcements.",
      techStack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Discord API", "OAuth2", "Webhooks"],
      githubUrl: "https://github.com/Seisen88/Discord_Bot_Website",
      demoUrl: "https://seisenbot.vercel.app/",
      imageUrl: "/images/bot_dashboard.png",
      gallery: [
        "/images/bot_dashboard.png",
        "/images/bot_moderation.png",
        "/images/bot_announcements.png"
      ],
      featured: false,
    },
    {
      title: "NGC Architect Showcase",
      description: "A commissioned thesis website showcasing architectural designs for the New Government Center (NGC). The site provides interactive visualizers for 2D floor plans, foundation structural frames, site elevations, and detailed area breakdowns.",
      techStack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "2D/3D Canvas", "Vector Graphics"],
      githubUrl: "https://github.com/Seisen88/Architect",
      demoUrl: "https://architect-theta-puce.vercel.app/",
      imageUrl: "/images/architect_landing.png",
      gallery: [
        "/images/architect_landing.png",
        "/images/architect_floorplan.png",
        "/images/architect_details.png"
      ],
      featured: false,
    },
  ],
  contact: {
    email: "zandrixjanpongos46@gmail.com",
    phone: "09304300733",
    address: "Bacolod City, Philippines",
    messagePlaceholder: "Tell me about your project, target timeline, or just say hello...",
  },
};
