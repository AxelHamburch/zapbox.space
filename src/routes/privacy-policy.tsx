import type { Route } from './+types/privacy-policy';
import { seo } from '@/lib/seo';
import EnglishNavigation from '@/components/EnglishNavigation';
import EnglishDatenschutz from '@/components/EnglishDatenschutz';
import EnglishFooter from '@/components/EnglishFooter';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Privacy Policy - ZapBox',
		description:
			'ZapBox privacy policy — this website collects no personal data, sets no cookies, and uses no tracking.',
	});
}

export default function PrivacyPolicy() {
	return (
		<>
			<EnglishNavigation activeTab="" setActiveTab={() => {}} />
			<EnglishDatenschutz />
			<EnglishFooter />
		</>
	);
}
