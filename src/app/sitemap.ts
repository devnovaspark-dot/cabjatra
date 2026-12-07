import type { MetadataRoute } from "next";

const BASE_URL = "https://www.cabjatra.com";

// Stable content-revision timestamps avoid artificial `new Date()` churn on every crawl.
const CORE_UPDATED = new Date("2026-12-04T00:00:00.000Z");
const SERVICES_UPDATED = new Date("2026-11-15T00:00:00.000Z");
const TOURS_UPDATED = new Date("2026-11-15T00:00:00.000Z");
const INFO_UPDATED = new Date("2026-10-01T00:00:00.000Z");
const LEGAL_UPDATED = new Date("2026-04-01T00:00:00.000Z");

interface SitemapRouteConfig {
  path: string;
  lastModified: Date;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  priority: number;
}

const SITEMAP_ROUTES: SitemapRouteConfig[] = [
  // Tier 1 — Homepage
  {
    path: "/",
    lastModified: CORE_UPDATED,
    changeFrequency: "daily",
    priority: 1.0,
  },

  // Tier 2 — Primary Cab Booking & City Service Money Pages
  {
    path: "/book-cab",
    lastModified: CORE_UPDATED,
    changeFrequency: "weekly",
    priority: 0.95,
  },
  {
    path: "/cab-service-in-bhubaneswar",
    lastModified: CORE_UPDATED,
    changeFrequency: "weekly",
    priority: 0.95,
  },
  {
    path: "/cab-service-in-puri",
    lastModified: CORE_UPDATED,
    changeFrequency: "weekly",
    priority: 0.95,
  },
  {
    path: "/book-online-taxi-in-kataka",
    lastModified: CORE_UPDATED,
    changeFrequency: "weekly",
    priority: 0.95,
  },

  // Tier 3 — Mobility Verticals & Service Hubs
  // Temporarily disabled /services hub page:
  // {
  //   path: "/services",
  //   lastModified: SERVICES_UPDATED,
  //   changeFrequency: "weekly",
  //   priority: 0.9,
  // },
  {
    path: "/services/airport-transfers",
    lastModified: SERVICES_UPDATED,
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    path: "/services/outstation-cabs",
    lastModified: SERVICES_UPDATED,
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    path: "/services/hourly-rentals",
    lastModified: SERVICES_UPDATED,
    changeFrequency: "weekly",
    priority: 0.9,
  },
  {
    path: "/services/local-city-rides",
    lastModified: SERVICES_UPDATED,
    changeFrequency: "weekly",
    priority: 0.9,
  },

  // Tier 4 — Curated Odisha Tour Packages & Custom Tour Flow
  {
    path: "/odisha-sightseeing-tour-packages",
    lastModified: TOURS_UPDATED,
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/bhubaneswar-tour-packages",
    lastModified: TOURS_UPDATED,
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/puri-tour-packages",
    lastModified: TOURS_UPDATED,
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/konark-tour-packages",
    lastModified: TOURS_UPDATED,
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/jagannath-puri-tour-package",
    lastModified: TOURS_UPDATED,
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/services/odisha-tours",
    lastModified: TOURS_UPDATED,
    changeFrequency: "weekly",
    priority: 0.85,
  },
  {
    path: "/book-tour",
    lastModified: TOURS_UPDATED,
    changeFrequency: "weekly",
    priority: 0.85,
  },

  // Tier 5 — Informational & Trust Pages
  {
    path: "/how-it-works",
    lastModified: INFO_UPDATED,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/about",
    lastModified: INFO_UPDATED,
    changeFrequency: "monthly",
    priority: 0.7,
  },
  {
    path: "/contact",
    lastModified: INFO_UPDATED,
    changeFrequency: "monthly",
    priority: 0.7,
  },

  // Tier 6 — Legal & Compliance Policies
  {
    path: "/privacy-policy",
    lastModified: LEGAL_UPDATED,
    changeFrequency: "yearly",
    priority: 0.3,
  },
  {
    path: "/terms-conditions",
    lastModified: LEGAL_UPDATED,
    changeFrequency: "yearly",
    priority: 0.3,
  },
  {
    path: "/cancellation-policy",
    lastModified: LEGAL_UPDATED,
    changeFrequency: "yearly",
    priority: 0.3,
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return SITEMAP_ROUTES.map(({ path, lastModified, changeFrequency, priority }) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
