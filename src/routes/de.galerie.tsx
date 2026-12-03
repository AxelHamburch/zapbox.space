import type { Route } from './+types/de.galerie';
import { seo } from '@/lib/seo';
import { galleries } from '@/lib/galleries';
import { GalleryOverview } from '@/components/GalleryPages';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Galerie - ZapBox',
		description: 'Bildergalerien zu ZapBox-Geräten, Aufbauten und Projekten mit Bitcoin Lightning.',
		image: galleries[0]?.cover.src,
	});
}

export default function GalleryOverviewPage() {
	return <GalleryOverview language="de" />;
}
