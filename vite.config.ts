import adapter from '@sveltejs/adapter-cloudflare';
import { sveltekit } from '@sveltejs/kit/vite';
import { mdsvex } from 'mdsvex';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	plugins: [
		sveltekit({
			extensions: ['.svelte', '.md'],
			// ponytail: held on mdsvex 0.12; 1.0.1 nests every **bold** in <strong><strong>. Revisit on 1.0.x.
			preprocess: [
				mdsvex({
					extensions: ['.md'],
					// mdsvex 0.12 types predate unified 11, which these plugins target; runtime is fine.
					rehypePlugins: [
						rehypeSlug,
						[rehypeAutolinkHeadings, { behavior: 'wrap', properties: { className: ['heading-anchor'] } }]
					] as never
				})
			],
			adapter: adapter(),
			inlineStyleThreshold: 10240,
			prerender: {
				handleUnseenRoutes: 'ignore'
			}
		})
	],
	test: {
		include: ['tests/**/*.{test,spec}.{js,ts}'],
		environment: 'jsdom',
		setupFiles: ['tests/setup.ts']
	}
});
