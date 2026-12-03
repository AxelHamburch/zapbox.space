import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { EnglishAppContent } from '@/components/EnglishApp';

const HERO_IMAGE =
	'/images/5d657a9d83c6302fbf79e88d00749ffb.webp';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'ZapBox - Bitcoin Lightning Switch',
		description:
			'The ZapBox is a ready-to-use Bitcoin Lightning switch with display, relay and web installer. Easy setup, no technical skills required.',
		image: HERO_IMAGE,
		jsonLd: [
			{
				'@context': 'https://schema.org',
				'@type': 'WebSite',
				name: 'ZapBox',
				url: 'https://zapbox.space/',
			},
			{
				'@context': 'https://schema.org',
				'@type': 'Organization',
				name: 'ZapBox',
				url: 'https://zapbox.space/',
				logo: HERO_IMAGE,
				description:
					'ZapBox is a ready-to-use Bitcoin Lightning switch with display, relay and web installer.',
			},
		],
	});
}

export default function Home() {
	return <EnglishAppContent />;
}
