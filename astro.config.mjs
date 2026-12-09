import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
// Set `site` to your final domain (needed later for sitemap + canonical URLs)
export default defineConfig({ site: 'https://example.com', integrations: [react()] });
