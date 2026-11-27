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
    tagline: "I build websites that help people share their work, find what they need, and manage everyday tasks.",
    bioShort: "Full-stack developer building websites and tools around the people who use them.",
    bioFull: "My client work ranges from Reiya's desktop app and website to Erasify, Vectra, and an architecture thesis presentation. Each project has a different purpose, so I start by understanding who will use it and what they need to do. From there, I work through the features with the client and make changes as we review the project together.",
    avatarUrl: "/images/prof1.png",
    resumeUrl: "/PONGOS_RESUME.pdf",
    socials: {
      linkedin: "https://linkedin.com",
      facebook: "https://www.facebook.com/ZJAN04/",
      telegram: "https://t.me/Seisen88",
      discord: "https://discord.com/users/seisen",
      email: "zandrixjanpongos46@gmail.com",
    },
    stats: [
      { label: "Experience Level", value: "Entry" },
      { label: "Completed Projects", value: "10+" },
      { label: "Client Projects", value: "5" },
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
      duration: "March 2026 – Present",
      location: "Remote",
      description: "Work directly with clients to turn their requirements into websites and desktop apps. Projects include the Reiya app and website, Erasify, Vectra, and an architecture thesis presentation.",
      highlights: [
        "Brought account management and game launching together in Reiya, with a product website where new users can learn about the app and download it.",
        "Kept image and video processing on the user's device in Erasify, with results available to download from the browser.",
        "Made the client's icon collection browsable and customizable through Vectra, including file conversion tools and an API for developers.",
        "Turned an architecture thesis proposal into interactive floor plans, structural views, and construction timelines for the client's presentation.",
        "Discussed requirements with clients, reviewed their feedback, and delivered work to agreed deadlines.",
      ],
      tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "PHP"],
    },
    {
      company: "University of St. La Salle – Guidance Office",
      role: "University Intern",
      duration: "January 2026 – May 2026",
      location: "Bacolod City, Philippines",
      description: "Helped the Guidance Office keep student records organized and its workstations running during my university internship.",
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
      description: "Worked on home internet connections across Bacolod, from running fiber cables to setting up wireless links between locations.",
      highlights: [
        "Installed fiber optic internet connections across residential areas, running and terminating cables from ISP drop points to individual homes.",
        "Configured and deployed point-to-point wireless links using Ubiquiti Gen2 and Gen3 antennas to extend network connectivity between locations.",
      ],
      tags: ["Fiber Optic", "Ubiquiti", "Networking", "P2P Wireless"],
    },
  ],
  projects: [
    {
      title: "Erasify AI",
      description: "For Erasify, I added drag-and-drop file selection, watermark removal for images and videos, and a download option. Processing happens on the user's device, so they can work with their media without uploading it to a server.",
      techStack: ["React", "JavaScript", "Browser Image Processing"],
      demoUrl: "https://erasify.net/",
      imageUrl: "/images/erasify_home.png",
      gallery: ["/images/erasify_home.png", "/images/erasify_details.png"],
      featured: true,
    },
    {
      title: "Reiya Account Manager",
      description: "Account search and pinned accounts help users find the Roblox account they want to use. Session checks show which logins need attention, while the game library and launch controls bring account selection and game launching into the same window.",
      techStack: ["Tauri", "Rust", "React", "TypeScript", "Tailwind CSS", "Recharts", "Vite"],
      demoUrl: "https://www.reiyaa.co/",
      imageUrl: "/images/reiya_app_current.png",
      gallery: [
        "/images/reiya_app_current.png",
        "/images/reiya_app_accounts_current.png",
        "/images/reiya_app_theme_current.png",
        "/images/reiya_app_bootstrapper_current.png",
      ],
      featured: true,
    },
    {
      title: "Viri Authenticator",
      description: "QR code setup lets users add an account without typing its authentication details by hand. I also included changing one-time codes for two-factor authentication and a biometric lock to protect access to those codes on the phone.",
      techStack: ["React Native", "Expo", "TypeScript", "expo-local-authentication", "expo-secure-store", "otpauth"],
      demoUrl: "",
      imageUrl: "/images/viri_onboarding.png",
      gallery: [
        "/images/viri_onboarding.png",
        "/images/viri_home.png",
        "/images/viri_settings.png",
      ],
      featured: false,
      mobileApp: true,
    },
    {
      title: "Binhi",
      description: "The web dashboard gives cooperative officers tools to track seed inventory, allocations, and farmer feedback. On the mobile side, farmers can request seeds and submit harvest reports, giving both sides a way to follow planting progress through the same system.",
      techStack: ["PHP", "JavaScript", "Flutter", "MySQL", "REST API"],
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
      title: "Reiya Website",
      description: "Feature previews show visitors what the desktop app can do, and the Free and Premium comparison helps them choose an option. A Windows download button gives interested users a direct next step, while the client has a website for presenting the product.",
      techStack: ["React", "JavaScript", "Responsive Design"],
      demoUrl: "https://www.reiyaa.co/",
      imageUrl: "/images/reiya_website_current.png",
      gallery: [
        "/images/reiya_website_current.png"
      ],
      featured: true,
    },
    {
      title: "Vectra",
      description: "Customizable icons and file conversion tools let designers prepare assets for their projects on the website. For developers, I added a public REST API so they can fetch the client's icons and logos directly from their own applications.",
      techStack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "REST API", "Vector Design"],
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
      description: "Script search, live status cards, and copy-loader buttons help players find a supported game and get started. The key-access guide and Premium plan comparison explain the available options, while update pages keep users informed about changes.",
      techStack: ["React","JavaScript","Responsive UI","Product Website"],
      demoUrl: "https://seisen.vercel.app/",
      imageUrl: "/images/seisen_current_home.png",
      gallery: [
        "/images/seisen_current_home.png",
        "/images/seisen_current_hub.png"
      ],
      featured: false,
    },
    {
      title: "Seisen UI Library",
      description: "Reusable windows and interface components give Roblox developers pieces they can put together for their scripts. The documentation includes setup instructions and usage examples to help them understand how each component works.",
      techStack: ["Luau", "Roblox Studio", "Roblox UI/UX", "Scripting Interface", "Documentation Website"],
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
      description: "I added web controls for spam and scam-link moderation so server moderators can adjust how the bot handles unwanted messages. Announcement scheduling and bot settings are available in the same dashboard, bringing those management tasks together.",
      techStack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Discord API", "OAuth2", "Webhooks"],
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
      description: "The client needed a clearer way to present a large architecture thesis. A 360° building model lets visitors explore each floor and room, including the doors, furniture, parking, and landscaping. Zoomable elevations and section drawings help explain how the spaces connect, while the coastal design keeps the presentation easy to follow on phones and larger screens.",
      techStack: ["Next.js", "React", "TypeScript", "Three.js", "Tailwind CSS", "Interactive 3D"],
      demoUrl: "https://architect-lake-seven.vercel.app/",
      imageUrl: "/images/architect_coastal_home.png",
      gallery: [
        "/images/architect_coastal_home.png",
        "/images/architect_model.png",
        "/images/architect_rooms.png",
        "/images/architect_site.png",
        "/images/architect_elevations.png",
        "/images/architect_sections.png"
      ],
      featured: true,
    },
  ],
  contact: {
    email: "zandrixjanpongos46@gmail.com",
    phone: "09304300733",
    address: "Bacolod City, Philippines",
    messagePlaceholder: "Who will use your website, what should it help them do, and when do you need it?",
  },
};
