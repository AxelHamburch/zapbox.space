import type { Route } from './+types/de.impressum';
import { seo } from '@/lib/seo';
import Navigation from '@/components/Navigation';
import Impressum from '@/components/Impressum';
import Footer from '@/components/Footer';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Impressum - ZapBox',
		description:
			'Impressum von ZapBox — Anbieterangaben gemäß §5 DDG.',
		path: '/de/impressum',
	});
}

export default function DeImpressum() {
	return (
		<>
			<Navigation language="de" activeTab="" setActiveTab={() => {}} />
			<Impressum />
			<Footer language="de" />
		</>
	);
}
