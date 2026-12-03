import type { Route } from './+types/de';
import { seo } from '@/lib/seo';
import { GermanAppContent } from '@/components/german-app';

const HERO_IMAGE =
	'/images/5d657a9d83c6302fbf79e88d00749ffb.webp';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'ZapBox - Bitcoin Lightning Switch',
		description:
			'Die ZapBox ist ein sofort einsatzbereiter Bitcoin-Lightning-Schalter mit Display, Relais und Web-Installer. Einfache Einrichtung, keine technischen Vorkenntnisse erforderlich.',
		image: HERO_IMAGE,
		path: '/de',
		jsonLd: [
			{
				'@context': 'https://schema.org',
				'@type': 'WebSite',
				name: 'ZapBox',
				url: 'https://zapbox.space/de/',
			},
			{
				'@context': 'https://schema.org',
				'@type': 'Organization',
				name: 'ZapBox',
				url: 'https://zapbox.space/',
				logo: HERO_IMAGE,
				description:
					'ZapBox ist ein sofort einsatzbereiter Bitcoin-Lightning-Schalter mit Display, Relais und Web-Installer.',
			},
		],
	});
}

export default function De() {
	return <GermanAppContent />;
}
