import type { MetadataRoute } from "next";

const BASE_URL = "https://www.beershivachaukhutia.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/academics", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/facility", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/message", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/disclosure", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/registeration", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/contact-us", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/gallery", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/image-gallery", priority: 0.6, changeFrequency: "weekly" as const },
    { path: "/video-gallery", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/news-event", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/blog", priority: 0.7, changeFrequency: "weekly" as const },
  ];

  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
