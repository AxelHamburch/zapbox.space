import type { Route } from './+types/gallery.$slug';
import { seo } from '@/lib/seo';
import { findGallery } from '@/lib/galleries';
import { GalleryDetail } from '@/components/GalleryPages';

export function meta({ matches, location, params }: Route.MetaArgs) {
	const gallery = findGallery(params.slug);
	return seo({ matches, location }, {
		title: gallery ? `${gallery.title.en} - ZapBox` : 'Gallery - ZapBox',
		description: gallery?.description.en || 'Photo galleries of ZapBox devices, builds and projects with Bitcoin Lightning.',
		image: gallery?.cover.src,
		noindex: !gallery,
	});
}

export default function GalleryPage({ params }: Route.ComponentProps) {
	return <GalleryDetail language="en" gallery={findGallery(params.slug)} />;
}
