// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import sanity from "@sanity/astro";
import vercel from "@astrojs/vercel";
import sitemap from "@astrojs/sitemap";

const { PUBLIC_SANITY_PROJECT_ID } = loadEnv(process.env.NODE_ENV || 'development', process.cwd(), "");

// https://astro.build/config
export default defineConfig({
  site: "https://lumigala.fr",
  output: 'server',
  integrations: [
    sanity({
      projectId: PUBLIC_SANITY_PROJECT_ID || "yfcpjyjt",
      dataset: "production",
      useCdn: true,
      // studioHost: "sergigala", // Optionnel : pour héberger le studio sur /studio
    }),
    sitemap(),
  ],
  adapter: vercel(),
});