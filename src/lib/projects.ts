export type Project = {
  slug: string;
  title: string;
  summary: string;
  year: string;
  category: string;
  technologies: string[];
  details: string[];
  image?: string;
  screenshots?: { src: string; alt: string; caption: string }[];
  liveUrl?: string;
  sourceUrl?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "securevault",
    title: "SecureVault",
    summary: "A full-stack encrypted password manager built around client-side encryption and security-aware UX.",
    year: "Live",
    category: "Security · Web app",
    technologies: ["Next.js", "TypeScript", "Clerk", "Prisma", "PostgreSQL (Neon)", "Web Crypto API", "Chrome Extension"],
    details: [
      "Separated account authentication from vault encryption: Clerk manages sign-in, while a separate master password unlocks vault data locally.",
      "Derived an AES-GCM key in the browser with PBKDF2. Vault fields are encrypted before API requests; PostgreSQL stores ciphertext and IVs, and decryption happens in the browser.",
      "Added encrypted vault CRUD, password generation and strength analysis, inactivity auto-lock, and security-event audit logs that avoid sensitive values.",
      "Integrated HaveIBeenPwned k-anonymity checks by sending only the first five characters of a browser-computed SHA-1 hash and comparing results locally.",
    ],
    image: "/images/projects/securevault/home.png",
    screenshots: [
      { src: "/images/projects/securevault/home.png", alt: "SecureVault landing page", caption: "Product landing page" },
      { src: "/images/projects/securevault/dashboard.png", alt: "SecureVault dashboard showing vault status and security events", caption: "Security dashboard" },
      { src: "/images/projects/securevault/vault.png", alt: "SecureVault encrypted vault interface", caption: "Encrypted vault" },
      { src: "/images/projects/securevault/tools.png", alt: "SecureVault password generator and strength tools", caption: "Password tools" },
      { src: "/images/projects/securevault/audit-logs.png", alt: "SecureVault security audit log timeline", caption: "Audit logs" },
      { src: "/images/projects/securevault/settings.png", alt: "SecureVault auto-lock settings", caption: "Auto-lock settings" },
    ],
    liveUrl: "https://securevault.alwaz.tech",
    sourceUrl: "https://github.com/Alwaz1143/securevault",
    featured: true,
  },
  {
    slug: "zaynah-salon-academy",
    title: "Zaynah Salon & Academy",
    summary: "A full-stack booking platform and mobile suite sharing one live backend.",
    year: "Live",
    category: "Product · Web & mobile",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Flutter", "Razorpay", "MSG91", "Firebase Auth"],
    details: [
      "Built a Next.js web app plus customer and admin Flutter Android apps on a shared Supabase PostgreSQL backend.",
      "Unified MSG91 mobile OTP and Firebase email sign-in with cookie/bearer sessions for web and mobile.",
      "Added real-time IST availability checks, booking capacity limits, tiered Razorpay advances, signature verification, and automatic cancellation refunds.",
      "Created an in-app updater backed by GitHub Releases and signed APK release automation.",
    ],
    featured: true,
  },
];
