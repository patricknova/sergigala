// @ts-check
import { defineConfig } from 'astro/config';
import sanity from "@sanity/astro";
import vercel from "@astrojs/vercel";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://lumigala.fr",
  output: 'server',
  integrations: [
    sanity({
      projectId: "your_project_id", // À remplacer par PUBLIC_SANITY_PROJECT_ID si besoin de dynamicité
      dataset: "production",
      useCdn: true,
      // studioHost: "sergigala", // Optionnel : pour héberger le studio sur /studio
    }),
    sitemap(),
  ],
  adapter: vercel(),
});