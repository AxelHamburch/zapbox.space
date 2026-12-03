import type { Config } from '@react-router/dev/config';

// Static hosting: every page is rendered to HTML at build time, no Node server needed.
// A new page has to be added to `prerender` here and to `src/routes.ts`.
export default {
	appDirectory: 'src',
	buildDirectory: 'build',
	ssr: false,
	prerender: [
		'/',
		'/contact',
		'/imprint',
		'/privacy-policy',
		'/de',
		'/de/kontakte',
		'/de/impressum',
		'/de/datenschutz',
		'/sitemap.xml',
		'/robots.txt',
	],
} satisfies Config;
