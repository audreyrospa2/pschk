import { defineConfig } from 'astro/config';

// Set SITE_URL in the GitHub Action (or locally) to your real subdomain,
// e.g. https://pacific.yourdomain.com
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
