// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: 'https://hookkeeper.com',
  integrations: [tailwind()],
  output: "hybrid",
  adapter: cloudflare()
});