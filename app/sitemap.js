import { SITE } from "./site";

// Static export has no server to answer a request, so the sitemap has to be
// resolved at build time.
export const dynamic = "force-static";

export default function sitemap() {
  return [
    {
      url: SITE.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
