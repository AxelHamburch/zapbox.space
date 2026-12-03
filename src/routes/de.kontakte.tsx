import type { Route } from './+types/de.kontakte';
import { seo } from '@/lib/seo';
import { GermanContactPage } from '@/components/german-app';

export function meta({ matches, location }: Route.MetaArgs) {
	return seo({ matches, location }, {
		title: 'Kontakte - ZapBox',
		description:
			'Kontaktieren Sie das ZapBox-Team per Lightning-Ticket, Telegram oder E-Mail.',
		path: '/de/kontakte',
	});
}

export default function DeKontakte() {
	return <GermanContactPage />;
}
