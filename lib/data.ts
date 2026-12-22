export const person = {
  name: "Diaa Altereh",
  fullName: "Mohammed Diaa Altereh",
  role: "Senior Flutter Developer",
  email: "alterhdiaa@gmail.com",
  phone: "+963 991 967 155",
  phoneHref: "tel:+963991967155",
  linkedin: "https://www.linkedin.com/in/diaaalterh/",
  gitlab: "https://gitlab.com/alterhdiaa",
  github: "https://github.com/diaa-altereh",
  cv: "/Mohammed_Diaa_Altereh_Flutter_Developer_CV.pdf",
} as const;

export type ProjectId = "moalem" | "hyper" | "tajir" | "sijili" | "study" | "tazkiyah" | "willow";

export type Screen = {
  src: string;
  alt: string;
  caption: string;
  /** Status bar ink for store captures that shipped without an iOS status bar. */
  status?: "light" | "dark";
};

/** A page of a web project, shown on the Mac. */
export type WebPage = { src: string; alt: string; caption: string; path: string };

export type Project = {
  id: ProjectId;
  name: string;
  kind: string;
  headline: string;
  story: string;
  part: string;
  facts: string[];
  client: string;
  clientHref?: string;
  icon?: string;
  screens: Screen[];
  pages?: WebPage[];
  details?: { title: string; text: string }[];
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "moalem",
    name: "Moalem",
    kind: "Home and vehicle services marketplace",
    headline: "Post the job, get offers from verified tradespeople.",
    story:
      "Someone in Syria needs an electrician, a plumber or a mechanic. They post the job with photos, verified tradespeople send offers, and the two sides settle the details in a private chat without having to share a phone number. Providers get a profile, a gallery of past work, stories, ratings and a store for materials.",
    part: "I own the Android and iOS apps: features, store releases and the CI/CD behind them.",
    facts: ["100K+ downloads on Google Play", "Android and iOS", "Arabic and English"],
    client: "IXCoders",
    clientHref: "https://ixcoders.com/",
    icon: "/screens/moalem-icon.webp",
    screens: [
      { src: "/screens/moalem-join.webp", alt: "Moalem provider sign-up with ID photo upload", caption: "Provider sign-up" },
      { src: "/screens/moalem-home.webp", alt: "Moalem home screen with stories and service categories", caption: "Home" },
      { src: "/screens/moalem-request.webp", alt: "Moalem form for posting a job with size, description and photos", caption: "Post a job" },
      { src: "/screens/moalem-store.webp", alt: "Moalem store listing products from providers", caption: "Store" },
    ],
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=app.ixcoders.moalem" },
      { label: "App Store", href: "https://apps.apple.com/us/app/moalem-easier-life/id6755186390" },
    ],
  },
  {
    id: "hyper",
    name: "One Hyper Market",
    kind: "Grocery delivery platform",
    headline: "Groceries across Damascus, from shelf to doorstep.",
    story:
      "Customers browse 11,400+ products from 290+ brands, find an item by scanning its barcode, apply coupons, and follow the driver on a map until the order reaches the door.",
    part: "I built the whole system alone with an AI-driven workflow: the Flutter app, the Next.js admin dashboard and landing page, and the Supabase backend.",
    facts: ["Built solo", "11,400+ products", "Android, iOS and web"],
    client: "IXCoders",
    clientHref: "https://ixcoders.com/",
    icon: "/screens/hyper-icon.webp",
    screens: [
      { src: "/screens/hyper-home.webp", alt: "One Hyper Market home with search, barcode scan and categories", caption: "Search or scan a barcode" },
      { src: "/screens/hyper-categories.webp", alt: "One Hyper Market grid of all grocery categories", caption: "Browse the aisles", status: "light" },
      { src: "/screens/hyper-product.webp", alt: "One Hyper Market product page with price and add to cart", caption: "Pick a product", status: "dark" },
      { src: "/screens/hyper-cart.webp", alt: "One Hyper Market cart with three products and a subtotal", caption: "Fill the cart" },
      { src: "/screens/hyper-checkout.webp", alt: "One Hyper Market checkout with address, coupon and order summary", caption: "Check out" },
      { src: "/screens/hyper-tracking.webp", alt: "One Hyper Market order timeline showing a delivered order", caption: "Track it to the door", status: "dark" },
    ],
    links: [
      { label: "Website", href: "https://www.onehypermarket.com/" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.ixcoders.onehypermarket" },
      { label: "App Store", href: "https://apps.apple.com/us/app/hyper-market-syria/id6814432761" },
    ],
  },
  {
    id: "tajir",
    name: "Tajir",
    kind: "E-commerce platform for merchants",
    headline: "A merchant’s storefront, stockroom and till in one app.",
    story:
      "Syrian merchants open an online store in two steps, then run it from the app: products, orders, shipping, marketing campaigns, and a point of sale that uses the phone camera as its barcode scanner. Tajir went on to organize the Syria E-commerce Forum 2026.",
    part: "I developed the mobile app as a freelancer.",
    facts: ["5K+ downloads on Google Play", "Android and iOS", "Point of sale built in"],
    client: "Freelance",
    icon: "/screens/tajir-icon.webp",
    screens: [
      { src: "/screens/tajir-products.webp", alt: "Tajir product list with categories and an add product button", caption: "Products", status: "dark" },
      { src: "/screens/tajir-orders.webp", alt: "Tajir orders dashboard grouped by order status", caption: "Orders by status", status: "dark" },
      { src: "/screens/tajir-start.webp", alt: "Tajir onboarding: create your store in two steps", caption: "Store in two steps", status: "light" },
    ],
    links: [
      { label: "Website", href: "https://tajir-platform.com/" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.tajir.store" },
      { label: "App Store", href: "https://apps.apple.com/us/app/tajir-store/id6449193242" },
      { label: "About the forum", href: "https://menastartupdigest.com/?p=47501" },
    ],
  },
  {
    id: "sijili",
    name: "Sijili Care",
    kind: "Clinic management system",
    headline: "The clinic keeps working when the internet doesn’t.",
    story:
      "Clinic management for medical practices, dentists above all: appointments, a tooth-by-tooth treatment chart, digital prescriptions, billing and expenses.",
    part: "I developed the Flutter app for Android and iOS, including its offline-first mode. Records live in SQLite on the device, so staff can keep going without a connection, and changes sync once it returns.",
    facts: ["1K+ downloads on Google Play", "Offline-first", "Android and iOS"],
    client: "Aurora Digital, Sweden",
    clientHref: "https://auroradigital.se/",
    icon: "/screens/sijili-icon.webp",
    screens: [
      { src: "/screens/sijili-settings.webp", alt: "Sijili Care menu with patients, prescriptions, invoices and staff", caption: "Everything in the clinic" },
      { src: "/screens/sijili-day.webp", alt: "Sijili Care day view with appointment calendar and session totals", caption: "The day at a glance" },
      { src: "/screens/sijili-patient.webp", alt: "Sijili Care patient page with treatment chart and medical record", caption: "Patient page" },
    ],
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.sijili.care.sijili_care" },
      { label: "App Store", href: "https://apps.apple.com/us/app/id6749210621" },
    ],
  },
  {
    id: "study",
    name: "Study Loop",
    kind: "E-learning platform",
    headline: "School lessons on video, sorted by grade and subject.",
    story:
      "Teachers record the lessons. Students watch them by grade and subject, plan homework in a task calendar, and put questions to the teacher when they get stuck. Some lessons are free and the rest come in paid packages.",
    part: "I handled the mobile app, the store releases and CI/CD.",
    facts: ["10K+ downloads on Google Play", "Rated 4.7 on Google Play", "Free and paid content"],
    client: "IXCoders",
    clientHref: "https://ixcoders.com/",
    icon: "/screens/study-icon.webp",
    screens: [
      { src: "/screens/study-home.webp", alt: "Study Loop home with news, courses and tasks", caption: "Home", status: "light" },
      { src: "/screens/study-course.webp", alt: "Study Loop maths course with video player and teacher profile", caption: "Course", status: "light" },
      { src: "/screens/study-tasks.webp", alt: "Study Loop homework calendar with maths and science tasks", caption: "Homework", status: "light" },
    ],
    links: [
      { label: "Website", href: "https://www.studyloop.net/" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.studyloop.app" },
    ],
  },
  {
    id: "tazkiyah",
    name: "Tazkiyah",
    kind: "Islamic web app: Quran, prayer times, adhkar",
    headline: "Quran, prayer times and daily adhkar in one calm place.",
    story:
      "Tazkiyah (تزكية) is an Arabic web app for keeping up daily worship. It works out prayer times for any city, holds the full Quran with recitations and tafsir, and shows which of 72 sunan can be done right now. There are no ads, and signing in is optional.",
    part: "I built all of it alone, with Claude Code in my workflow: the Next.js app, the Firebase backend and the offline mode.",
    facts: ["Live on the web", "Installs like an app", "Works offline"],
    client: "My own project",
    icon: "/screens/tazkiyah-icon.webp",
    screens: [
      { src: "/screens/tazkiyah-phone.webp", alt: "Tazkiyah on a phone, open on its home page", caption: "Home", status: "light" },
      { src: "/screens/tazkiyah-phone-prayer.webp", alt: "Tazkiyah prayer times for Damascus with a countdown to the next prayer", caption: "Prayer times", status: "light" },
      { src: "/screens/tazkiyah-phone-adhkar.webp", alt: "Tazkiyah morning adhkar with a sunrise behind a mosque", caption: "Morning adhkar", status: "light" },
      { src: "/screens/tazkiyah-phone-mushaf.webp", alt: "A page of the Quran in Tazkiyah on a phone", caption: "Quran", status: "light" },
    ],
    pages: [
      { src: "/screens/tazkiyah-home.webp", alt: "Tazkiyah home page with evening adhkar and site search", caption: "Home", path: "/" },
      { src: "/screens/tazkiyah-prayer.webp", alt: "Prayer times for Damascus with a countdown to Maghrib over a live sky", caption: "Prayer times", path: "/prayer-times" },
      { src: "/screens/tazkiyah-adhkar.webp", alt: "Morning adhkar page with a sunrise behind a mosque", caption: "Adhkar", path: "/adhkar/morning" },
      { src: "/screens/tazkiyah-mushaf.webp", alt: "Page 293 of the mushaf, set like the printed Madinah edition", caption: "Quran", path: "/quran/page/293" },
      { src: "/screens/tazkiyah-sunan.webp", alt: "Sunan page listing what can be done at this time of day", caption: "Sunan", path: "/sunan" },
      { src: "/screens/tazkiyah-studio.webp", alt: "Video studio for sharing verses with a reciter and background", caption: "Video studio", path: "/quran/share" },
    ],
    details: [
      { title: "Quran", text: "All 604 pages in the 1405 Madinah print. Each page is measured from its own font, so every line fills the page as it does on paper. Around it: more than 240 reciters, 54 tafsir books, memorization tools and a daily reading plan." },
      { title: "Prayer times", text: "Calculated on the device with 23 official methods, then compared by script with an independent API across 24 test cases worldwide. The sky behind them follows the sun’s real position." },
      { title: "Adhkar and sunan", text: "Morning and evening adhkar with a counter that remembers your place, all 131 chapters of Hisn al-Muslim, and 72 sunan whose hadith references are checked by script." },
      { title: "Video studio", text: "Pick verses, a reciter and a background, and the browser renders the MP4 itself with WebCodecs. It first tests which encoder is faster on that device, then keeps exporting while you browse." },
      { title: "Reading groups", text: "Friends finish the Quran together from an invite link, either reading the same pages or splitting its 30 parts. Firestore security rules decide who can see and change what." },
      { title: "Offline", text: "A service worker keeps the app open without a connection. Readers can also download the Quran, tafsir and recitations, and an interrupted download carries on where it stopped." },
      { title: "Reminders", text: "Push notifications for prayers, adhkar and reading, each in the user’s own time zone. Every device stores its next reminder time, so the server only reads the ones that are due." },
      { title: "Speed on cheap phones", text: "I profiled the home page on a Galaxy A35 and rebuilt its animated cards. They went from 11–20 frames per second to about 115." },
    ],
    links: [{ label: "Visit the site", href: "https://tazkiyah-islam.vercel.app/" }],
  },
  {
    id: "willow",
    name: "Willow Care",
    kind: "Online healthcare, doctor and patient apps",
    headline: "Two apps, one consultation.",
    story: "Online appointment booking, real-time chat and video calls between doctors and patients.",
    part: "I built both Flutter apps at Willow Technology.",
    facts: [],
    client: "Willow Technology",
    screens: [],
    links: [],
  },
];

export const projectById = Object.fromEntries(projects.map((p) => [p.id, p])) as Record<ProjectId, Project>;

export type Skill = {
  id: string;
  label: string;
  /** Extra words an employer might type. */
  also?: string[];
  /** Where it was used, and what for. Only filled in where the project really uses it. */
  used: Partial<Record<ProjectId, string>>;
};

export type SkillGroup = { name: string; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    name: "Mobile",
    skills: [
      {
        id: "flutter",
        label: "Flutter",
        also: ["dart", "cross-platform", "mobile", "android", "ios"],
        used: {
          moalem: "Android and iOS from one codebase, for customers and providers",
          hyper: "The full customer app",
          tajir: "The merchant app, including point of sale",
          sijili: "The clinic app for Android and iOS",
          study: "The student app",
          willow: "Separate doctor and patient apps",
        },
      },
      {
        id: "clean-architecture",
        label: "Clean Architecture",
        also: ["architecture", "solid", "dependency injection", "ddd"],
        used: {
          moalem: "Feature modules with repositories and injected dependencies",
          sijili: "Feature modules with injected dependencies",
        },
      },
      {
        id: "native",
        label: "Native Kotlin and Swift",
        also: ["method channels", "platform channels", "android", "ios", "kotlin", "swift"],
        used: {
          tajir: "Method Channels into Kotlin and Swift for device features",
          study: "Method Channels into Kotlin and Swift",
        },
      },
      {
        id: "barcode",
        label: "Barcode scanning",
        also: ["camera", "qr", "pos", "point of sale", "scanner"],
        used: {
          hyper: "Scan a product to find and order it",
          tajir: "The phone camera as the scanner for point of sale",
        },
      },
      { id: "flutter-web", label: "Flutter Web", also: ["web"], used: {} },
      { id: "material", label: "Material Design", also: ["ui", "design system"], used: {} },
    ],
  },
  {
    name: "State management",
    skills: [
      {
        id: "bloc",
        label: "BLoC / Cubit",
        also: ["bloc", "cubit", "state management", "flutter_bloc"],
        used: {
          moalem: "Cubits across every feature, checkout included",
          tajir: "Blocs and Cubits across the merchant app",
          sijili: "Cubits throughout the clinic app",
          willow: "Cubits in both the doctor and patient apps",
        },
      },
      {
        id: "riverpod",
        label: "Riverpod",
        also: ["provider", "state management"],
        used: { hyper: "State for the whole customer app" },
      },
      { id: "getx", label: "GetX", also: ["get", "state management"], used: { study: "Controllers, routing and dependency injection" } },
    ],
  },
  {
    name: "Real-time and location",
    skills: [
      {
        id: "agora",
        label: "Agora calls",
        also: ["video", "audio", "webrtc", "calling", "video call", "rtc"],
        used: { willow: "Video and audio consultations between doctor and patient" },
      },
      {
        id: "chat",
        label: "Real-time chat",
        also: ["messaging", "websocket", "sockets", "realtime"],
        used: {
          willow: "Doctor and patient chat",
          moalem: "Private chat between customers and providers",
        },
      },
      {
        id: "maps",
        label: "Google Maps",
        also: ["location", "gps", "geolocation", "map", "tracking"],
        used: {
          hyper: "Delivery address picker and live driver tracking",
          moalem: "Map and device location for service requests",
          tajir: "Map and device location",
          willow: "Map and device location",
        },
      },
      {
        id: "polylines",
        label: "Polylines",
        also: ["route", "directions", "tracking", "map"],
        used: { hyper: "The driver’s route drawn on the tracking map" },
      },
      { id: "background-location", label: "Background location", also: ["tracking", "gps", "geolocation"], used: {} },
    ],
  },
  {
    name: "Payments",
    skills: [
      { id: "syriatel", label: "Syriatel Cash", also: ["payment", "gateway", "wallet"], used: { moalem: "Checkout with code verification for provider packages" } },
      {
        id: "ecash",
        label: "eCash",
        also: ["payment", "gateway", "card"],
        used: { moalem: "Web checkout for provider packages", tajir: "Gateway for merchant invoices" },
      },
      { id: "paymera", label: "Paymera", also: ["payment", "gateway", "card"], used: { hyper: "Payment provider in checkout" } },
      { id: "stripe", label: "Stripe", also: ["payment", "gateway", "card"], used: {} },
      { id: "iap", label: "In-app purchases", also: ["payment", "subscription", "billing", "storekit"], used: {} },
    ],
  },
  {
    name: "Backend and data",
    skills: [
      {
        id: "fcm",
        label: "Push notifications",
        also: ["firebase", "cloud messaging", "fcm", "notifications"],
        used: {
          moalem: "Cloud Messaging plus local notifications",
          hyper: "Order status updates",
          tajir: "Cloud Messaging plus local notifications",
          sijili: "Cloud Messaging plus local notifications",
          study: "Cloud Messaging plus local notifications",
          tazkiyah: "Web push for prayers, adhkar and reading, per time zone",
          willow: "Cloud Messaging in both apps",
        },
      },
      {
        id: "analytics",
        label: "Firebase Analytics",
        also: ["firebase", "tracking", "events"],
        used: { tajir: "In-app event tracking", sijili: "In-app event tracking", tazkiyah: "Feature events, with ad signals turned off", willow: "Usage events in both apps" },
      },
      {
        id: "supabase",
        label: "Supabase",
        also: ["postgres", "sql", "backend", "database", "edge functions"],
        used: { hyper: "The whole backend: schema, migrations and functions" },
      },
      {
        id: "rest",
        label: "REST APIs",
        also: ["api", "http", "dio", "retrofit", "backend", "postman"],
        used: {
          moalem: "Typed API clients agreed with the backend team",
          tajir: "The app’s link to the Tajir platform",
          sijili: "Remote source behind the offline sync",
          study: "The app’s link to the learning platform",
        },
      },
      { id: "firebase-auth", label: "Firebase Auth", also: ["google sign-in", "apple sign-in", "login", "firebase", "oauth"], used: { tazkiyah: "Google sign-in, plus guests who can upgrade without losing progress" } },
      { id: "firestore", label: "Firestore", also: ["firebase", "nosql", "database"], used: { tazkiyah: "Cross-device sync and reading groups, guarded by security rules" } },
      { id: "mysql", label: "MySQL", also: ["sql", "database"], used: {} },
    ],
  },
  {
    name: "Offline",
    skills: [
      {
        id: "sqlite",
        label: "SQLite",
        also: ["sqflite", "database", "local storage", "sql"],
        used: { sijili: "Clinic records stored on the device" },
      },
      {
        id: "offline-first",
        label: "Offline-first sync",
        also: ["offline", "sync", "background sync", "local storage", "cache"],
        used: {
          sijili: "Works without internet, then syncs changes in the background",
          tazkiyah: "Service worker, resumable downloads and sync on return",
        },
      },
    ],
  },
  {
    name: "Release and CI/CD",
    skills: [
      {
        id: "codemagic",
        label: "Codemagic",
        also: ["ci", "cd", "ci/cd", "pipeline", "devops"],
        used: {
          moalem: "Pipeline that builds and ships both platforms",
          tajir: "Build and release workflow",
          study: "Build and release workflow",
        },
      },
      {
        id: "shorebird",
        label: "Shorebird",
        also: ["code push", "ota", "hotfix", "patch"],
        used: { tajir: "Over-the-air patches", sijili: "Over-the-air patches" },
      },
      {
        id: "stores",
        label: "Play Console and App Store Connect",
        also: ["app store", "google play", "release", "publishing", "testflight"],
        used: {
          moalem: "Store releases on both platforms",
          hyper: "Store releases on both platforms",
          study: "Google Play releases",
        },
      },
      { id: "gitlab-ci", label: "GitLab CI", also: ["ci", "cd", "ci/cd", "pipeline", "devops"], used: {} },
    ],
  },
  {
    name: "Quality",
    skills: [
      {
        id: "sentry",
        label: "Sentry",
        also: ["monitoring", "crash", "errors", "observability"],
        used: { tajir: "Error monitoring in production", sijili: "Error monitoring in production" },
      },
      {
        id: "crashlytics",
        label: "Crashlytics",
        also: ["firebase", "monitoring", "crash", "errors"],
        used: { willow: "Crash reports for both apps" },
      },
      {
        id: "testing",
        label: "Unit testing",
        also: ["tests", "flutter_test", "tdd", "qa"],
        used: { tajir: "Test suite with flutter_test", hyper: "Tests with flutter_test", sijili: "Tests with flutter_test" },
      },
      { id: "devtools", label: "Performance profiling", also: ["devtools", "memory", "optimization", "performance", "fps"], used: { tazkiyah: "Profiled on a Galaxy A35: 11–20 fps to about 115" } },
    ],
  },
  {
    name: "Web and AI",
    skills: [
      {
        id: "nextjs",
        label: "Next.js",
        also: ["react", "react.js", "web", "frontend", "dashboard"],
        used: { hyper: "The admin dashboard and the landing page", tazkiyah: "The whole app: App Router, prerendered pages, route handlers" },
      },
      {
        id: "typescript",
        label: "React and TypeScript",
        also: ["react", "typescript", "ts", "javascript", "frontend", "web"],
        used: { tazkiyah: "Every screen, the audio player and the video exporter" },
      },
      { id: "tailwind", label: "Tailwind CSS", also: ["css", "styling", "frontend", "web"], used: { tazkiyah: "Right-to-left interface with its own design system" } },
      { id: "pwa", label: "Installable web apps (PWA)", also: ["pwa", "service worker", "web", "progressive web app"], used: { tazkiyah: "Install prompt, offline pages and web push" } },
      {
        id: "claude-code",
        label: "Claude Code",
        also: ["ai", "claude", "llm", "agents"],
        used: { hyper: "The AI-driven workflow used to build the platform solo", tazkiyah: "Pair-programming across the build" },
      },
      { id: "mcp", label: "AI agents and MCP", also: ["ai", "llm", "agents", "claude", "model context protocol"], used: {} },
    ],
  },
  {
    name: "Tools",
    skills: [
      { id: "git", label: "Git", also: ["github", "gitlab", "version control"], used: {} },
      { id: "jira", label: "Jira", also: ["agile", "scrum"], used: {} },
      { id: "figma", label: "Figma", also: ["design"], used: {} },
    ],
  },
];

export const allSkills: Skill[] = skillGroups.flatMap((g) => g.skills);
export const skillById = Object.fromEntries(allSkills.map((s) => [s.id, s])) as Record<string, Skill>;

export function skillsForProject(id: ProjectId): Skill[] {
  return allSkills.filter((s) => s.used[id]);
}

const groupOf = Object.fromEntries(skillGroups.flatMap((g) => g.skills.map((s) => [s.id, g.name.toLowerCase()])));

/** "video calls" and "payments" should find what "video call" and "payment" find. */
const forms = (query: string) => {
  const q = query.trim().toLowerCase().replace(/\s+/g, " ");
  return q.length > 3 && q.endsWith("s") ? [q, q.slice(0, -1)] : [q];
};

export function searchSkills(query: string): Skill[] {
  const qs = forms(query);
  if (!qs[0]) return allSkills;
  const words = qs[0].split(" ").map((w) => forms(w));
  const rank = (s: Skill) => {
    const label = s.label.toLowerCase();
    const also = s.also ?? [];
    const group = groupOf[s.id];
    if (qs.includes(label)) return 0;
    if (qs.some((q) => label.startsWith(q))) return 1;
    if (qs.some((q) => also.includes(q))) return 2;
    if (qs.some((q) => label.includes(q))) return 3;
    if (qs.some((q) => also.some((a) => a.startsWith(q)))) return 4;
    if (qs[0].length > 2 && qs.some((q) => also.some((a) => a.includes(q)))) return 5;
    if (qs[0].length > 2 && qs.some((q) => group.includes(q))) return 6;
    const all = [label, group, ...also].join(" ");
    if (words.length > 1 && words.every((w) => w.some((f) => all.includes(f)))) return 7;
    return 99;
  };
  return allSkills
    .map((s) => ({ s, r: rank(s), n: Object.keys(s.used).length }))
    .filter((x) => x.r < 99)
    .sort((a, b) => a.r - b.r || b.n - a.n)
    .map((x) => x.s);
}

/**
 * What to show while someone is still typing: normally the best match, but a
 * broad word such as "payments" or "firebase" shows every skill it covers.
 */
export function previewSkills(query: string): Skill[] {
  const matches = searchSkills(query);
  const best = matches[0];
  if (!best) return [];
  const qs = forms(query);
  if (qs.some((q) => best.label.toLowerCase().startsWith(q)) && !qs.some((q) => best.also?.includes(q))) return [best];
  const broad = matches.filter((s) => Object.keys(s.used).length > 0 && qs.some((q) => s.also?.includes(q) || groupOf[s.id].startsWith(q)));
  return broad.length ? broad : [best];
}
