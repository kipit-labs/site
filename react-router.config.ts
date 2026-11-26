import type { Config } from "@react-router/dev/config";

// Every page is prerendered to static HTML; GitHub Pages serves build/client.
export default {
  ssr: false,
  prerender: ["/", "/sitemap.xml", "/robots.txt"],
} satisfies Config;
