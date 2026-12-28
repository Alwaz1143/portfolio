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
  readme?: {
    featureGroups?: { title: string; items: string[] }[];
    stack?: { layer: string; technologies: string }[];
    architecture?: string;
    setupSections?: { title: string; body?: string; steps?: string[]; code?: string }[];
    scripts?: { command: string; purpose: string }[];
    deployment?: { title: string; body: string; code?: string }[];
  };
};

export const projects: Project[] = [
  {
    slug: "foyer",
    title: "Foyer",
    summary: "A glassmorphic browser startpage combining live widgets, unified web and AI search, Unsplash wallpapers, and a synced shortcut workspace.",
    year: "Product",
    category: "Product · Web & extension",
    technologies: ["Next.js", "React", "TypeScript", "Firebase", "WXT", "Chrome MV3", "Unsplash API"],
    details: [
      "Turned the browser's new-tab moment into a calm, widget-driven workspace with live time, calendar, weather, headlines, and wallpaper controls.",
      "Built a unified search experience across nine web and AI engines with local history, keyboard focus, and a persisted Google AI Mode toggle.",
      "Created a section-filtered shortcut system with drag-and-drop organization, browser bookmark import, JSON portability, favicon fallbacks, and cross-device sync.",
      "Extended the product into a Chrome companion that saves the active page, syncs native bookmarks, bridges media playback, and queues offline changes.",
    ],
    image: "/images/projects/foyer/landing.png",
    screenshots: [
      { src: "/images/projects/foyer/landing.png", alt: "Foyer dashboard with live widgets and unified search", caption: "Widget-driven startpage" },
      { src: "/images/projects/foyer/bookmarks.png", alt: "Foyer shortcut workspace with section filters", caption: "Section-filtered shortcut workspace" },
      { src: "/images/projects/foyer/wallpaper-picker.png", alt: "Foyer wallpaper picker with favorites and explore tabs", caption: "Wallpaper picker and Unsplash collection" },
      { src: "/images/projects/foyer/connect-unsplash.png", alt: "Foyer Unsplash connection popover", caption: "Unsplash save flow" },
      { src: "/images/projects/foyer/settings.png", alt: "Foyer settings modal with widget toggles", caption: "Tailored settings" },
      { src: "/images/projects/foyer/login.png", alt: "Foyer sign-in and guest mode screen", caption: "Cloud sync or guest mode" },
    ],
    liveUrl: "https://foyer.alwaz.tech",
    sourceUrl: "https://github.com/Alwaz1143/Foyer",
    featured: true,
    readme: {
      featureGroups: [
        {
          title: "Web app",
          items: [
            "Cloud Sync and Guest Mode with Firebase Authentication, Google Sign-In, password reset, Cloud Firestore sync, and zero-signup local persistence.",
            "Two-pane shortcut grid with a sticky section sidebar, frosted-glass panels, horizontal shortcut cards, and automatic Show N more collapse in All view.",
            "Smart drag and drop for reordering shortcuts within and across sections, dropping shortcuts onto sidebar categories, and rearranging sections.",
            "Unified search across Google, YouTube, Perplexity, ChatGPT, Claude, Gemini, X, Reddit, and Wikipedia with per-engine history and / keyboard focus.",
            "Google AI Mode with a persisted sparkle toggle that opens Google searches with the AI Mode parameter.",
            "Dashboard widgets for a live clock, interactive calendar, weather with a six-day forecast, and expandable top headlines news.",
            "Dynamic Unsplash wallpapers with keyword rotation, favorites, Explore search, OAuth collection sync, and a wallpaper picker modal.",
            "Floating mini media player that mirrors active audio and video from another browser tab through the companion extension.",
            "Bookmark import and review queue with 300-plus domain classifications, duplicate detection, JSON export/import, and confidence-aware review.",
            "Auto-detect on add plus desktop context menus and mobile long-press quick actions for editing and deleting shortcuts.",
          ],
        },
        {
          title: "Companion browser extension",
          items: [
            "Save the active page directly to a chosen section or create a new section from the extension popup.",
            "Reuse the web app's classifier for automatic categorization, duplicate detection, and review badges for uncertain matches.",
            "Sync native Chrome and Brave bookmarks through a service worker and keep the same layout updated in Firestore.",
            "Bridge media session metadata and controls for Spotify, YouTube, and browser-tab playback.",
            "Queue bookmarks offline and flush them automatically after authentication.",
          ],
        },
      ],
      stack: [
        { layer: "Framework", technologies: "Next.js 15 (App Router), React 19" },
        { layer: "Language", technologies: "TypeScript with strict mode" },
        { layer: "Auth and database", technologies: "Firebase v10 Authentication and Cloud Firestore" },
        { layer: "Icons", technologies: "Font Awesome 6, @lobehub/icons, and custom SVG icons" },
        { layer: "Styling", technologies: "Modular CSS, glassmorphism, CSS custom properties, animations, and responsive breakpoints" },
        { layer: "Extension build", technologies: "WXT 0.19, React 19, Chrome MV3, and Vite" },
        { layer: "Wallpapers", technologies: "Unsplash API and OAuth 2.0 through a server-side Next.js route" },
        { layer: "Deployment", technologies: "Vercel static and serverless deployment" },
      ],
      architecture: `foyer/
├── docs/images/                  Product showcase screenshots
├── src/app/                      Web pages and API routes
├── src/components/               Auth, widgets, media, wallpaper, and shortcut UI
├── src/contexts/                 Auth and category state with local-to-cloud sync
├── src/hooks/                    Search, weather, news, wallpaper, media, and sync hooks
├── src/lib/                      Firebase, types, defaults, classifiers, storage, and utilities
├── src/styles/css/               Variables, base, widgets, categories, modals, and responsive styles
├── extension/                    WXT Chrome MV3 companion extension
├── firestore.rules               User-scoped Firestore security rules
└── package.json                  Web and extension scripts`,
      setupSections: [
        {
          title: "Clone and install",
          body: "Clone the repository, move into the project, and install the dependencies.",
          code: "git clone https://github.com/yourusername/foyer.git\ncd foyer\nnpm install",
        },
        {
          title: "Firebase configuration",
          body: "Create a Firebase project on the Spark plan, enable Email/Password and Google authentication, enable Firestore, and deploy the user-scoped security rules. Add the web app credentials to .env.local.",
          code: "NEXT_PUBLIC_FIREBASE_API_KEY=...\nNEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...\nNEXT_PUBLIC_FIREBASE_PROJECT_ID=...\nNEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...\nNEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...\nNEXT_PUBLIC_FIREBASE_APP_ID=...\nNEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=...",
        },
        {
          title: "Unsplash configuration (optional)",
          body: "Create an Unsplash app with public, write_likes, and write_collections scopes, then add the access key and client secret. Register the local and production callback URLs in the Unsplash dashboard.",
          code: "NEXT_PUBLIC_UNSPLASH_ACCESS_KEY=...\nUNSPLASH_CLIENT_SECRET=...\n\n# Callback URLs\nhttp://localhost:3000/unsplash-callback\nhttp://127.0.0.1:3000/unsplash-callback\nhttps://yourdomain.com/unsplash-callback",
        },
        {
          title: "Run the web app",
          body: "Start the Next.js development server and open the local URL in your browser.",
          code: "npm run dev\n# Open http://localhost:3000",
        },
        {
          title: "Build the companion extension",
          body: "Build the Chrome MV3 extension, load the output folder as an unpacked extension, and sign in with the same Firebase project as the web app.",
          steps: [
            "Run npm run ext:build from the repository root.",
            "Open brave://extensions or chrome://extensions and enable Developer mode.",
            "Choose Load unpacked and select extension/.output/chrome-mv3/.",
            "Sign in with an existing Firebase account or create a new account from the extension.",
          ],
          code: "npm run ext:build",
        },
        {
          title: "Use bookmark import",
          body: "Export bookmarks as HTML from Chrome, Brave, or Firefox, then use the Bookmarks action in Foyer to preview categories and import them. Lower-confidence matches can be reviewed before they are added.",
          steps: [
            "Export bookmarks from chrome://bookmarks or the Firefox Library.",
            "Upload the HTML file in Foyer's Bookmarks action.",
            "Review each title, folder, detected category, and confidence level.",
            "Choose duplicate, unmatched-section, and review-queue options, then click Import.",
          ],
        },
        {
          title: "Google AI Mode",
          body: "Select Google in the search engine dropdown, enable the sparkle toggle, and submit a query. The preference persists across reloads.",
          steps: [
            "Select Google in the search engine dropdown.",
            "Toggle the sparkle icon inside the search bar.",
            "Submit a query to open Google AI Mode.",
          ],
        },
        {
          title: "Extension distribution",
          body: "Package a shareable zip without publishing to the Chrome Web Store.",
          code: "cd extension\nnpx wxt zip\n# Creates extension/.output/foyer-extension-1.0.0-chrome.zip",
        },
      ],
      scripts: [
        { command: "npm run dev", purpose: "Start the web app in development mode" },
        { command: "npm run build", purpose: "Build the web app for production" },
        { command: "npm run start", purpose: "Start the production server" },
        { command: "npm run lint", purpose: "Run Next.js lint checks" },
        { command: "npm run typecheck", purpose: "Run the TypeScript checker" },
        { command: "npm run ext:dev", purpose: "Start the WXT extension with HMR" },
        { command: "npm run ext:build", purpose: "Build the extension for production" },
        { command: "npm run ext:icons", purpose: "Regenerate PNG icons from SVG" },
      ],
      deployment: [
        {
          title: "Web app",
          body: "Deploy the web app to Vercel and configure every .env.local value in the Vercel dashboard. Mark UNSPLASH_CLIENT_SECRET as sensitive.",
          code: "npx vercel --prod",
        },
        {
          title: "Extension",
          body: "No hosting deployment is required. Load the unpacked output or distribute the zip generated by WXT.",
        },
      ],
    },
  },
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
