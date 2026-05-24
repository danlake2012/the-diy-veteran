import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
  output: 'static',
  site: 'https://thediyveterian.com',
  vite: {
    ssr: {
      external: ['svgo']
    }
  }
});
