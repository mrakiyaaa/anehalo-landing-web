import type { MetadataRoute } from "next";
import { product } from "@/config/product";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${product.siteUrl}/`, changeFrequency: "monthly", priority: 1 }];
}
