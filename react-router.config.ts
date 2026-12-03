import fs from 'node:fs';
import type { Config } from '@react-router/dev/config';

// Static hosting: every page is rendered to HTML at build time, no Node server needed.
// A new page has to be added to `prerender` here and to `src/routes.ts`.
// Gallery pages are added automatically from `src/data/galleries.json`
// (generated from the `galleries/` folders by `scripts/build-galleries.mjs`).
const STATIC_PAGES = [
	'/',
	'/contact',
	'/imprint',
	'/privacy-policy',
	'/de',
	'/de/kontakte',
	'/de/impressum',
	'/de/datenschutz',
	'/gallery',
	'/de/galerie',
	'/sitemap.xml',
	'/robots.txt',
];

function galleryPages(): string[] {
	const file = new URL('./src/data/galleries.json', import.meta.url);
	if (!fs.existsSync(file)) return [];
	const galleries: { slug: string }[] = JSON.parse(fs.readFileSync(file, 'utf8'));
	return galleries.flatMap(({ slug }) => [`/gallery/${slug}`, `/de/galerie/${slug}`]);
}

export default {
	appDirectory: 'src',
	buildDirectory: 'build',
	ssr: false,
	prerender: () => [...STATIC_PAGES, ...galleryPages()],
} satisfies Config;
