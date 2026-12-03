import type { Route } from './+types/de.galerie.$slug';
import { seo } from '@/lib/seo';
import { findGallery } from '@/lib/galleries';
import { GalleryDetail } from '@/components/GalleryPages';

export function meta({ matches, location, params }: Route.MetaArgs) {
	const gallery = findGallery(params.slug);
	return seo({ matches, location }, {
		title: gallery ? `${gallery.title.de} - ZapBox` : 'Galerie - ZapBox',
		description: gallery?.description.de || 'Bildergalerien zu ZapBox-Geräten, Aufbauten und Projekten mit Bitcoin Lightning.',
		image: gallery?.cover.src,
		noindex: !gallery,
	});
}

export default function GalleryPage({ params }: Route.ComponentProps) {
	return <GalleryDetail language="de" gallery={findGallery(params.slug)} />;
}
