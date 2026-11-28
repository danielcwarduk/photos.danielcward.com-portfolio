// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	// Required for canonical URLs and sitemap generation. Must match the
	// production origin exactly — a mismatch here silently emits wrong
	// canonicals, which is worse than emitting none.
	site: 'https://photos.danielcward.com',
	trailingSlash: 'always',
	integrations: [
		sitemap(),
	],
});
