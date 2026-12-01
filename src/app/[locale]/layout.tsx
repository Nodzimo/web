import clsx from 'clsx'
import { getLocale, getMessages } from 'next-intl/server'
import { fontVariables } from '@/app/_lib/fonts'
import { routing } from '@/i18n/routing'
import { Providers } from './_components/providers'
import '../globals.css'

export function generateStaticParams() {
	return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({
	children,
}: LayoutProps<'/[locale]'>) {
	const locale = await getLocale()
	const intlLocale = new Intl.Locale(locale)
	const direction = intlLocale.getTextInfo().direction ?? 'ltr'
	const { ErrorPage } = await getMessages()
	const { region } = intlLocale
	console.debug(`[SN] Locale: ${locale}, Region: ${region}`)

	return (
		<html
			className={clsx(
				fontVariables,
				'nui-interactive nui-surface nui-boundaries nui-links h-full antialiased',
			)}
			dir={direction}
			lang={locale}
			suppressHydrationWarning
		>
			<body className={'flex min-h-full flex-col'}>
				<Providers direction={direction} messages={{ ErrorPage }}>
					{children}
				</Providers>
			</body>
		</html>
	)
}
