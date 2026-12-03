import type { Route } from './+types/de.datenschutz';
import { seo } from '@/lib/seo';
import Navigation from '@/components/Navigation';
import Datenschutz from '@/components/Datenschutz';
import Footer from '@/components/Footer';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Datenschutzerklärung - ZapBox',
		description:
			'Datenschutzerklärung von ZapBox — diese Website erhebt keine personenbezogenen Daten, setzt keine Cookies und verwendet kein Tracking.',
		path: '/de/datenschutz',
	});
}

export default function DeDatenschutz() {
	return (
		<>
			<Navigation language="de" activeTab="" setActiveTab={() => {}} />
			<Datenschutz />
			<Footer language="de" />
		</>
	);
}
