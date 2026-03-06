import {
  AppWindow,
  BriefcaseBusiness,
  Building2,
  Building,
  ClipboardCheck,
  Compass,
  GraduationCap,
  HeartPulse,
  LayoutTemplate,
  MonitorSmartphone,
  PencilRuler,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Stethoscope,
  Store,
  UserRoundSearch,
  Waypoints,
} from "lucide-react";

export const siteConfig = {
  name: "Viscion Technology Inc.",
  shortName: "Viscion",
  email: "viscion@viscion.tech",
  url: "https://www.viscion.tech",
  phone: "09954296829",
  phoneIntl: "+639954296829",
  addressLines: [
    "3F The Bunker",
    "San Jose Tenejero District 2",
    "City of Balanga",
    "Bataan, Philippines 2100",
  ],
  address: "3F The Bunker, San Jose Tenejero District 2, City of Balanga, Bataan, Philippines 2100",
  mapLink: "https://maps.app.goo.gl/tNdQCeuQ5FDsAtGi8",
  description:
    "Viscion Technology Inc. is a Philippine technology company building modern web apps, mobile apps, websites, UI/UX systems, and custom software solutions for government, education, healthcare, retail, startups, and enterprises.",
  heroHeadline:
    "Your Trusted Tech Partner for Web, App, and Software Development in the Philippines",
  heroSubheadline:
    "Viscion helps businesses, institutions, and government offices build modern digital solutions with strategic design, scalable engineering, and dependable local collaboration from Balanga, Bataan.",
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Industries", href: "/industries" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
  { label: "Careers", href: "/careers" },
];

export const primaryNavigation = [
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Portfolio", href: "/portfolio" },
];

export const services = [
  {
    title: "Mobile App Development",
    slug: "mobile-app-development",
    icon: Smartphone,
    summary:
      "Launch dependable mobile experiences for customers, employees, and field teams with native-feeling apps built for real operational use.",
    problem:
      "Many organizations still rely on fragmented tools, manual workflows, or outdated mobile experiences that limit adoption and service delivery.",
    idealClient:
      "Government units, schools, healthcare providers, retailers, and growing companies that need a custom mobile product aligned to their process.",
    deliverables: ["Product planning", "UX flows and UI design", "iOS and Android-ready app build", "Admin dashboards", "Post-launch support"],
    outcomes: ["Improved service access", "Higher user adoption", "Operational efficiency", "Scalable digital channels"],
  },
  {
    title: "Web App Development",
    slug: "web-app-development",
    icon: AppWindow,
    summary:
      "Create secure, scalable web platforms that streamline internal operations, customer journeys, and data-driven workflows.",
    problem:
      "Legacy systems and spreadsheets create inefficiency, inconsistent reporting, and poor visibility across teams.",
    idealClient:
      "Organizations that need custom portals, dashboards, management systems, and workflow automation tailored to their operation.",
    deliverables: ["Business analysis", "System architecture", "Custom dashboards", "Role-based access", "Testing and deployment"],
    outcomes: ["Faster execution", "Better reporting", "Reduced manual work", "Institution-grade scalability"],
  },
  {
    title: "UI/UX Design",
    slug: "ui-ux-design",
    icon: PencilRuler,
    summary:
      "Design user-centered digital experiences that feel modern, intuitive, and conversion-focused from first click to long-term adoption.",
    problem:
      "Good software fails when interfaces are unclear, inefficient, or disconnected from real user behavior.",
    idealClient:
      "Teams launching a new digital product, improving an existing platform, or preparing for investor, stakeholder, or procurement presentations.",
    deliverables: ["Research synthesis", "User journeys", "Wireframes", "High-fidelity interfaces", "Design systems"],
    outcomes: ["Higher usability", "Stronger trust", "Faster product validation", "Cleaner handoff to development"],
  },
  {
    title: "Website Development",
    slug: "website-development",
    icon: LayoutTemplate,
    summary:
      "Build polished, high-performance websites that strengthen credibility, improve discoverability, and convert serious inquiries.",
    problem:
      "Many websites look dated, load slowly, and fail to support sales, recruitment, or institutional trust-building goals.",
    idealClient:
      "Corporations, schools, healthcare organizations, startups, and public-sector entities that need a stronger digital presence.",
    deliverables: ["Information architecture", "Responsive design", "CMS-ready pages", "SEO foundations", "Analytics-ready launch"],
    outcomes: ["Stronger brand presence", "More qualified inquiries", "Better search visibility", "Modern first impression"],
  },
  {
    title: "Custom Software Solutions",
    slug: "custom-software-solutions",
    icon: Waypoints,
    summary:
      "Develop purpose-built software that fits the way your organization works instead of forcing your team around generic tools.",
    problem:
      "Off-the-shelf systems can be rigid, expensive to adapt, and poorly matched to local institutional requirements.",
    idealClient:
      "Organizations with unique processes, compliance needs, multi-step approvals, or service delivery workflows.",
    deliverables: ["Requirements mapping", "Custom modules", "System integrations", "Admin controls", "Long-term enhancement support"],
    outcomes: ["Process alignment", "Lower tool sprawl", "Data consistency", "Long-term digital leverage"],
  },
] as const;

export const differentiators = [
  {
    title: "Philippine-Based, Institution-Ready",
    description:
      "Work with a local technology partner that understands how Philippine organizations operate, communicate, and make decisions.",
    icon: Building2,
  },
  {
    title: "Custom-Built Around Your Workflow",
    description:
      "We design and build around your actual process, users, and business goals instead of forcing your team into generic templates.",
    icon: Compass,
  },
  {
    title: "User-Centered Product Thinking",
    description:
      "Every experience is shaped by usability, clarity, and adoption so the final product performs in the real world.",
    icon: UserRoundSearch,
  },
  {
    title: "Scalable Engineering",
    description:
      "From websites to operational platforms, Viscion builds with long-term maintainability, performance, and extension in mind.",
    icon: Rocket,
  },
  {
    title: "Reliable Collaboration",
    description:
      "Stakeholders need transparency, responsiveness, and disciplined delivery. Our process is built to support that expectation.",
    icon: ShieldCheck,
  },
  {
    title: "Design That Supports Conversion",
    description:
      "We align design, messaging, and structure to help clients generate trust, inquiries, and stakeholder buy-in.",
    icon: BriefcaseBusiness,
  },
] as const;

export const industries = [
  {
    title: "Government / LGU",
    icon: Building,
    summary:
      "Digital platforms for citizen services, internal workflows, data management, and public-facing credibility.",
  },
  {
    title: "Education",
    icon: GraduationCap,
    summary:
      "Enrollment support systems, school websites, portals, and digital tools that improve communication and administration.",
  },
  {
    title: "Corporate / Enterprise",
    icon: BriefcaseBusiness,
    summary:
      "Internal systems, digital products, and scalable web platforms that support operations, growth, and brand confidence.",
  },
  {
    title: "Healthcare",
    icon: HeartPulse,
    summary:
      "Patient-facing apps, scheduling workflows, operational dashboards, and modern interfaces for healthcare teams.",
  },
  {
    title: "Retail",
    icon: Store,
    summary:
      "Commerce-ready websites, customer engagement tools, and operations-focused systems for modern retail teams.",
  },
  {
    title: "Startups",
    icon: MonitorSmartphone,
    summary:
      "MVP design and development for founders who need speed, polish, and a credible product foundation.",
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Discovery",
    description: "We align on business goals, users, current pain points, and project scope before anything is designed or built.",
    icon: UserRoundSearch,
  },
  {
    step: "02",
    title: "Strategy",
    description: "We shape the product direction, priorities, architecture, and roadmap so decisions stay aligned from the start.",
    icon: Compass,
  },
  {
    step: "03",
    title: "UI/UX Design",
    description: "We turn requirements into clear user flows, screens, design systems, and stakeholder-ready visual direction.",
    icon: PencilRuler,
  },
  {
    step: "04",
    title: "Development",
    description: "We build the front end, back end, and integrations with performance, maintainability, and security in mind.",
    icon: ClipboardCheck,
  },
  {
    step: "05",
    title: "Testing",
    description: "We validate usability, performance, quality, and stability before launch to reduce surprises in production.",
    icon: ShieldCheck,
  },
  {
    step: "06",
    title: "Launch & Support",
    description: "We deploy confidently and continue supporting optimization, iteration, and long-term product health.",
    icon: Rocket,
  },
] as const;

export const faqs = [
  {
    question: "How long does a website or software project usually take?",
    answer:
      "Timelines depend on scope, approvals, and integrations. A focused website can launch in a few weeks, while larger web or mobile systems typically run in phased delivery cycles over several months.",
  },
  {
    question: "Does Viscion work with government offices and schools in the Philippines?",
    answer:
      "Yes. Viscion is positioned to support LGUs, institutions, schools, and private organizations that need a reliable Philippine technology partner with structured delivery and professional communication.",
  },
  {
    question: "Can you build custom software instead of using templates?",
    answer:
      "Yes. Custom software solutions are a core offering. We build around your workflow, reporting needs, user types, and operational requirements rather than forcing an off-the-shelf setup.",
  },
  {
    question: "Do you handle both mobile and web app development?",
    answer:
      "Yes. Viscion provides mobile app development, web app development, UI/UX design, and supporting website or custom system work depending on the product roadmap.",
  },
  {
    question: "Do you offer support and maintenance after launch?",
    answer:
      "Yes. Ongoing support can include enhancements, fixes, optimization, content updates, and long-term technical guidance after the initial launch.",
  },
  {
    question: "Can Viscion help if we are still defining the project?",
    answer:
      "Yes. Discovery and strategy are part of the process. We help clients clarify scope, priorities, and the right technical direction before major build decisions are made.",
  },
] as const;

export const clientLogos = ["Aster", "Northpoint", "CivicOne", "Harbor Health", "BluePeak", "Lattice Works"];

export const portfolioItems = [
  {
    title: "Citizen Service Portal",
    industry: "Government / LGU",
    summary: "A modern service portal concept for requests, announcements, and public information access.",
    servicesProvided: ["Web App Development", "UI/UX Design"],
    impact: "Prepared for faster response handling, clearer citizen communication, and service visibility.",
  },
  {
    title: "Academic Operations Platform",
    industry: "Education",
    summary: "A school operations dashboard concept for enrollment coordination, records access, and internal workflows.",
    servicesProvided: ["Custom Software Solutions", "Web App Development"],
    impact: "Structured to reduce administrative friction and improve cross-department visibility.",
  },
  {
    title: "Healthcare Appointment Experience",
    industry: "Healthcare",
    summary: "A patient-facing scheduling and care coordination product direction with a clear mobile-first interface.",
    servicesProvided: ["Mobile App Development", "UI/UX Design"],
    impact: "Designed to improve scheduling efficiency and create a more trusted digital touchpoint.",
  },
  {
    title: "Retail Growth Website",
    industry: "Retail",
    summary: "A conversion-focused website system for a regional retail brand with stronger campaign landing paths.",
    servicesProvided: ["Website Development", "UI/UX Design"],
    impact: "Built to support better first impressions, product discovery, and lead generation.",
  },
  {
    title: "Startup Launch Platform",
    industry: "Startups",
    summary: "An MVP-ready web product concept built for rapid launch, investor visibility, and roadmap growth.",
    servicesProvided: ["Web App Development", "UI/UX Design"],
    impact: "Prepared to accelerate validation while keeping the system extensible for future releases.",
  },
  {
    title: "Enterprise Workflow Hub",
    industry: "Corporate / Enterprise",
    summary: "A centralized internal operations platform concept connecting requests, approvals, and reporting.",
    servicesProvided: ["Custom Software Solutions", "Web App Development"],
    impact: "Positioned to simplify fragmented workflows and create cleaner operational oversight.",
  },
] as const;

export const jobOpenings = [
  {
    title: "Frontend Developer",
    type: "Full-time",
    location: "Balanga, Bataan / Hybrid",
    summary: "Build polished, high-performance interfaces for client websites, dashboards, and digital products.",
  },
  {
    title: "UI/UX Designer",
    type: "Project-based",
    location: "Remote / Philippines",
    summary: "Create user-centered flows, interface systems, and presentation-ready visual work for product engagements.",
  },
  {
    title: "Project Coordinator",
    type: "Full-time",
    location: "Balanga, Bataan",
    summary: "Support delivery coordination, client communication, documentation, and internal project rhythm.",
  },
] as const;

export const trustMetrics = [
  { label: "Priority service lines", value: "5" },
  { label: "Core industries served", value: "6" },
  { label: "Delivery stages in process", value: "6" },
  { label: "Based in", value: "Balanga, Bataan" },
] as const;
