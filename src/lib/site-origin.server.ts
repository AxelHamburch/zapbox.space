/**
 * The public origin of this site, used for canonical links, `og:url`, the sitemap
 * and robots.txt. It is a constant because the pages are rendered at build time,
 * where the request only knows `localhost`.
 */
export const siteOrigin = (_request: Request): string => 'https://zapbox.space';
