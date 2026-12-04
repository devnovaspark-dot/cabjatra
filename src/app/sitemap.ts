import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.cabjatra.com";
  const routes = [
    "/",
    "/cab-service-in-bhubaneswar",
    "/cab-service-in-puri",
    "/book-online-taxi-in-kataka",
    "/odisha-sightseeing-tour-packages",
    "/bhubaneswar-tour-packages",
    "/puri-tour-packages",
    "/konark-tour-packages",
    "/jagannath-puri-tour-package",
    "/book-cab",
    "/book-tour",
    "/how-it-works",
    "/about",
    "/contact",
    "/services",
    "/services/airport-transfers",
    "/services/outstation-cabs",
    "/services/hourly-rentals",
    "/services/local-city-rides",
    "/services/odisha-tours",
    "/privacy-policy",
    "/terms-conditions",
    "/cancellation-policy",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/" ? "daily" : "weekly",
    priority: route === "/" ? 1.0 : 0.8,
  }));
}
