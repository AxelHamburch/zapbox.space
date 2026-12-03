import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
	index('routes/home.tsx'),
	route('contact', 'routes/contact.tsx'),
	route('imprint', 'routes/imprint.tsx'),
	route('privacy-policy', 'routes/privacy-policy.tsx'),
	route('de', 'routes/de.tsx'),
	route('de/kontakte', 'routes/de.kontakte.tsx'),
	route('de/impressum', 'routes/de.impressum.tsx'),
	route('de/datenschutz', 'routes/de.datenschutz.tsx'),
	route('gallery', 'routes/gallery.tsx'),
	route('gallery/:slug', 'routes/gallery.$slug.tsx'),
	route('de/galerie', 'routes/de.galerie.tsx'),
	route('de/galerie/:slug', 'routes/de.galerie.$slug.tsx'),
	route('sitemap.xml', 'routes/sitemap.xml.ts'),
	route('robots.txt', 'routes/robots.txt.ts'),
] satisfies RouteConfig;
