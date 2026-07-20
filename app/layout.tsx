// import type { Metadata } from 'next';
// import { Barlow_Condensed, Geist_Mono, Work_Sans } from 'next/font/google';
// import './globals.css';
// import { Locale } from './i18n/content';

// export function generateStaticParams() {
// 	return [{ locale: 'pt' }, { locale: 'en' }, { locale: 'es' }];
// }

// const workSans = Work_Sans({
// 	variable: '--font-work-sans',
// 	subsets: ['latin'],
// });

// const barlowCondensed = Barlow_Condensed({
// 	variable: '--font-barlow-condensed',
// 	subsets: ['latin'],
// 	weight: ['500', '600', '700', '800', '900'],
// });

// const geistMono = Geist_Mono({
// 	variable: '--font-geist-mono',
// 	subsets: ['latin'],
// });

// export const metadata: Metadata = {
// 	title: 'TCarneiro — Escavações e Aluguer de Máquinas',
// 	description:
// 		'Landing page da TCarneiro para escavações, terraplanagem e aluguer de máquinas no Algarve.',
// };

// export default async function RootLayout({
// 	children,
// 	params,
// }: Readonly<{
// 	children: React.ReactNode;
// 	params: Promise<{ locale?: Locale }>;
// }>) {
// 	const locale = (await params).locale ? (await params).locale : 'pt-PT';

// 	console.log(locale)
// 	return (
// 		<html
// 			lang={locale}
// 			className={`${workSans.variable} ${barlowCondensed.variable} ${geistMono.variable} h-full antialiased`}>
// 			<body className='min-h-full flex flex-col'>{children}</body>
// 		</html>
// 	);
// }

import type { Metadata } from 'next';
import { Barlow_Condensed, Geist_Mono, Work_Sans } from 'next/font/google';
import './globals.css';

const workSans = Work_Sans({
	variable: '--font-work-sans',
	subsets: ['latin'],
});

const barlowCondensed = Barlow_Condensed({
	variable: '--font-barlow-condensed',
	subsets: ['latin'],
	weight: ['500', '600', '700', '800', '900'],
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
});

export const metadata: Metadata = {
	title: 'TCarneiro — Escavações e Aluguer de Máquinas',
	description:
		'Landing page da TCarneiro para escavações, terraplanagem e aluguer de máquinas no Algarve.',
};

// NOTE: this is the true root layout — it renders <html>/<body> and sits
// ABOVE the [locale] route segment. Next.js only passes a layout the params
// for segments from the root down to *that* layout, so `params.locale` here
// was always undefined (the old code's fallback to 'pt-PT' was silently
// always firing). We can't fix that without either (a) making the whole
// site dynamic via headers()/middleware just to read the locale, which
// throws away static generation for a page that should stay fully static,
// or (b) moving [locale] above the root layout, which isn't possible since
// '/' has to keep working with no prefix. So `lang` is fixed to 'pt' — the
// per-page <title>/<meta description> ARE correctly localized (see
// generateMetadata in page.tsx and [locale]/page.tsx), which matters more
// for SEO than the html lang attribute.
export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang='pt'
			className={`${workSans.variable} ${barlowCondensed.variable} ${geistMono.variable} h-full antialiased`}>
			<body className='min-h-full flex flex-col'>{children}</body>
		</html>
	);
}