import clsx from 'clsx'
import type { Metadata } from 'next'
import { getLocale, getMessages, getTranslations } from 'next-intl/server'
import { fontVariables } from '@/app/_lib'
import { routing } from '@/i18n'
import { Footer, Header, Main, Providers } from './_components'
import '@nodzimo/ui/styles.css'
import '../globals.css'

export async function generateMetadata(): Promise<Metadata> {
	const locale = await getLocale()
	const t = await getTranslations('Metadata')
	const title = t('title')

	return {
		description: t('description'),
		title: {
			default: title,
			template: `%s | ${title} | ${locale.toUpperCase()}`,
		},
	}
}

export function generateStaticParams() {
	return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
	children,
}: LayoutProps<'/[locale]'>) {
	const locale = await getLocale()
	const { ErrorPage } = await getMessages()
	const clientMessages = { ErrorPage }
	const { region } = new Intl.Locale(locale)
	console.debug(`[SN] Locale: ${locale}, Region: ${region}`)

	return (
		<html
			className={clsx(
				fontVariables,
				'nui-interactive nui-surface nui-boundaries nui-links h-full antialiased',
			)}
			dir={locale === 'ar' ? 'rtl' : 'ltr'}
			lang={locale}
			suppressHydrationWarning
		>
			<body className={'flex min-h-full flex-col'}>
				<Providers messages={clientMessages}>
					<Header />
					<Main>{children}</Main>
					<Footer />
				</Providers>
			</body>
		</html>
	)
}
