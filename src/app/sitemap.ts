import type { MetadataRoute } from "next";
import { posts } from "@/lib/blog";

const frenchMonths = [
  "janvier",
  "février",
  "mars",
  "avril",
  "mai",
  "juin",
  "juillet",
  "août",
  "septembre",
  "octobre",
  "novembre",
  "décembre",
];

function postDate(date: string) {
  const [day, month, year] = date.split(" ");
  const monthIndex = frenchMonths.indexOf(month);
  return new Date(Date.UTC(Number(year), monthIndex, Number(day)));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.gregodev.com";

  return [
    {
      url: base,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${base}/blog`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...posts.map((post) => ({
      url: `${base}/blog/${post.slug}`,
      lastModified: postDate(post.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    {
      url: `${base}/about`,
      lastModified: new Date("2026-05-26"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/devis`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/mentions-legales`,
      lastModified: new Date("2026-05-20"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}/confidentialite`,
      lastModified: new Date("2026-05-20"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}/cgv`,
      lastModified: new Date("2026-12-21"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
