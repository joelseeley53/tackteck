import { type LucideIcon, Code2, Church, Globe, Compass, Target, Puzzle, Wrench, Handshake, TrendingUp, Scaling, Clock, ClipboardList, MessageSquare, Archive, Network, Store, Building2, GraduationCap, HeartHandshake, Users, Landmark, Sprout } from "lucide-react";

import radianceImage from "@/assets/portfolio/radiance.png.asset.json";
import mitSystemImage from "@/assets/portfolio/mit-system.png.asset.json";
import nawiriImage from "@/assets/portfolio/nawiri.png.asset.json";

/* ------------------------------------------------------------------ */
/* Site-wide facts                                                      */
/* ------------------------------------------------------------------ */

export const site = {
  name: "TackTech",
  tagline: "Technology with Purpose.",
  phone: "+254 723 259 914",
  whatsappUrl: "https://wa.me/254723259914",
  location: "Kenya",
  // TODO: replace email with the real TackTech address before launch.
  email: "hello@tacktech.co.ke",
  established: "Established 2025",
  liveSystems: "3 live systems",
  copyright: "© 2026 TackTech. All rights reserved.",
};

export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

/* ------------------------------------------------------------------ */
/* Hero                                                                 */
/* ------------------------------------------------------------------ */

export const hero = {
  supporting: "We build management systems, websites and digital platforms to simplify daily work for churches, businesses and institutions across Kenya.",
  primaryCta: { label: "Book a free consultation", href: "#contact" },
  secondaryCta: { label: "See our work", href: "#work" },
};

/* ------------------------------------------------------------------ */
/* The problem                                                          */
/* ------------------------------------------------------------------ */

export const problem = {
  lead: "Most organisations run on scattered files and manual work.",
  supporting: "That costs time, accuracy and visibility. We replace it with systems your team will actually use.",
  points: [
    { icon: Clock, title: "Manual processes", text: "Repeated manual work slows teams down." },
    { icon: ClipboardList, title: "Admin overload", text: "Growing records and tasks are hard to manage." },
    { icon: MessageSquare, title: "Communication gaps", text: "Teams work from different information." },
    { icon: Archive, title: "Scattered records", text: "Important information is difficult to find." },
    { icon: Network, title: "Limited digital infrastructure", text: "Missing tools make daily work harder." },
  ],
};

/* ------------------------------------------------------------------ */
/* Services                                                             */
/* ------------------------------------------------------------------ */

export type Service = { icon: LucideIcon; title: string; description: string; bullets: string[] };

export const services: Service[] = [
  {
    icon: Code2,
    title: "Custom Software & Systems",
    description: "Management systems designed around the way your organisation works.",
    bullets: [
      "Management systems",
      "Workflow automation",
      "Dashboards",
    ],
  },
  {
    icon: Church,
    title: "Church & Institutional Technology",
    description: "Digital tools that help churches and institutions manage everyday work.",
    bullets: [
      "Membership and attendance",
      "Giving and finance",
      "Events and communication",
    ],
  },
  {
    icon: Globe,
    title: "Websites & Digital Presence",
    description: "Clear, professional digital experiences for organisations and businesses.",
    bullets: [
      "Corporate websites",
      "Landing pages",
      "Portals",
    ],
  },
  {
    icon: Compass,
    title: "Consultancy & Digital Transformation",
    description: "Practical guidance to identify gaps and make technology work better.",
    bullets: [
      "Needs assessment",
      "System integration",
      "Technology strategy",
    ],
  },
];

/* ------------------------------------------------------------------ */
/* How we work                                                          */
/* ------------------------------------------------------------------ */

export const process = {
  steps: [
    { number: "01", title: "Discover", text: "Understand the organisation, its needs and the challenge." },
    { number: "02", title: "Design", text: "Shape a practical solution around the team's work." },
    { number: "03", title: "Develop", text: "Build and test the system, site or platform." },
    { number: "04", title: "Deploy", text: "Launch the solution and help people adopt it." },
    { number: "05", title: "Drive", text: "Drive adoption and sustained impact across the organisation." },
  ],
  closing: "Practical, scalable and sustainable.",
};

/* ------------------------------------------------------------------ */
/* Our work                                                             */
/* ------------------------------------------------------------------ */

export type WorkItem = {
  name: string;
  tag: string;
  image: string;
  imageAlt: string;
  problem: string;
  solution: string;
  outcome: string;
};

export const work = {
  title: "Real systems, in daily use.",
  subtitle: "",
  items: [
    {
      name: "Radiance",
      tag: "Church & Organisational Management",
      image: radianceImage.url,
      imageAlt: "Radiance management system screenshot",
      problem: "Leadership needed a live view of a growing organisation.",
      solution: "A church and organisational management system.",
      outcome: "Tracks members, departments, attendance, rotas and reported challenges with role-based access.",
    },
    {
      name: "MIT System",
      tag: "Institutional Management",
      image: mitSystemImage.url,
      imageAlt: "MIT System management platform screenshot",
      problem: "The institute needed one place to manage each student's journey.",
      solution: "A ministry training institute system from enrolment to alumni.",
      outcome: "Brings records, attendance, exams, fees, reports and an activity log together.",
    },
    {
      name: "Nawiri",
      tag: "Brand Website & E-commerce",
      image: nawiriImage.url,
      imageAlt: "Nawiri Skin Care online storefront screenshot",
      problem: "The Mombasa skincare brand needed a simple way to sell online.",
      solution: "A mobile-first storefront with a product showcase and shopping cart.",
      outcome: "Gives Nawiri a clear, brand-led online shop for its skincare products.",
    },
  ] satisfies WorkItem[],
};

/* ------------------------------------------------------------------ */
/* Why TackTech                                                         */
/* ------------------------------------------------------------------ */

export type WhyItem = { icon: LucideIcon; title: string; text: string };

export const whyItems: WhyItem[] = [
  { icon: Target, title: "Purpose-driven", text: "We build technology to solve real organisational problems." },
  { icon: Puzzle, title: "Tailored", text: "Solutions are shaped around the people who use them." },
  { icon: Wrench, title: "Practical", text: "We focus on tools teams can adopt and use." },
  { icon: Handshake, title: "Reliable", text: "We value trust, accountability and lasting relationships." },
  { icon: TrendingUp, title: "Continuously improving", text: "We help systems evolve with the organisation." },
  { icon: Scaling, title: "Built to scale", text: "We plan for the needs of a growing organisation." },
];

/* ------------------------------------------------------------------ */
/* Who we serve                                                         */
/* ------------------------------------------------------------------ */

export type Market = { icon: LucideIcon; label: string };

export const markets: Market[] = [
  { icon: Church, label: "Churches and faith-based organisations" },
  { icon: Store, label: "SMEs" },
  { icon: Building2, label: "Corporates" },
  { icon: GraduationCap, label: "Schools and institutions" },
  { icon: HeartHandshake, label: "NGOs" },
  { icon: Users, label: "Community organisations" },
  { icon: Landmark, label: "Professional bodies" },
  { icon: Sprout, label: "Entrepreneurs" },
];

/* ------------------------------------------------------------------ */
/* The Five Ts                                                          */
/* ------------------------------------------------------------------ */

export const fiveTs = [
  { word: "Transformation" },
  { word: "Technology" },
  { word: "Trust" },
  { word: "Tenacity" },
  { word: "Trajectory" },
];

/* ------------------------------------------------------------------ */
/* Contact                                                              */
/* ------------------------------------------------------------------ */

export const contact = {
  title: "Tell us what you're trying to fix.",
  subtitle: "Tell us what you need and we'll show you how we'd approach it.",
  orgTypePlaceholder: "Select your organisation type",
  submitLabel: "Send message",
  successTitle: "Message received",
  successText: "Thank you for reaching out. We’ll get back to you shortly.",
  whatsappLabel: "Chat on WhatsApp",
};

// Organisation types offered in the contact form dropdown.
export const orgTypeOptions = markets.map((m) => m.label);

export type ContactFormValues = {
  name: string;
  organisation: string;
  email: string;
  orgType: string;
  message: string;
};
