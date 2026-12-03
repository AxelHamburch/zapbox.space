import type { Route } from './+types/gallery';
import { seo } from '@/lib/seo';
import { galleries } from '@/lib/galleries';
import { GalleryOverview } from '@/components/GalleryPages';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Gallery - ZapBox',
		description: 'Photo galleries of ZapBox devices, builds and projects with Bitcoin Lightning.',
		image: galleries[0]?.cover.src,
	});
}

export default function GalleryOverviewPage() {
	return <GalleryOverview language="en" />;
}
