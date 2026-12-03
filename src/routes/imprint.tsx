import type { Route } from './+types/imprint';
import { seo } from '@/lib/seo';
import EnglishNavigation from '@/components/EnglishNavigation';
import EnglishImprint from '@/components/EnglishImprint';
import EnglishFooter from '@/components/EnglishFooter';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Imprint - ZapBox',
		description:
			'Legal imprint for ZapBox — provider information pursuant to Section 5 DDG.',
	});
}

export default function Imprint() {
	return (
		<>
			<EnglishNavigation activeTab="" setActiveTab={() => {}} />
			<EnglishImprint />
			<EnglishFooter />
		</>
	);
}
