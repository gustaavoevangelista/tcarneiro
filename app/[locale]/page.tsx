import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import HomeView from '../HomeView';
import { getDictionary } from '../i18n/content';

export type Locale = 'pt' | 'en' | 'es';

const locales: Locale[] = ['pt', 'en', 'es'];

export function generateStaticParams() {
	return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale?: string }>;
}): Promise<Metadata> {
	const { locale } = await params;

	if (!locale || !locales.includes(locale as Locale)) {
		return {};
	}

	const t = getDictionary(locale as Locale);
	return {
		title: t.seo.title,
		description: t.seo.description,
		alternates: {
			languages: {
				pt: '/pt',
				en: '/en',
				es: '/es',
			},
		},
	};
}

export default async function LocalizedPage({
	params,
}: {
	params: Promise<{ locale?: string }>;
}) {
	const { locale } = await params;

	if (!locale || !locales.includes(locale as Locale)) {
		notFound();
	}

	return <HomeView locale={locale as Locale} />;
}
