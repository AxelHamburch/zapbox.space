import type { Route } from './+types/contact';
import { seo } from '@/lib/seo';
import { EnglishContactPage } from '@/components/EnglishApp';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Contact - ZapBox',
		description:
			'Get in touch with the ZapBox team via Lightning ticket, Telegram, or email.',
	});
}

export default function Contact() {
	return <EnglishContactPage />;
}
