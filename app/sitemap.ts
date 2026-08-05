import type { MetadataRoute } from "next";
import { destinations, travelPackages } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://wandervista-travels.example.com";

  const staticPages = ["", "/destinations", "/packages", "/about", "/contact"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    })
  );

  const destinationPages = destinations.map((d) => ({
    url: `${baseUrl}/destinations?category=${d.category}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const packagePages = travelPackages.map(() => ({
    url: `${baseUrl}/packages`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...destinationPages, ...packagePages];
}
