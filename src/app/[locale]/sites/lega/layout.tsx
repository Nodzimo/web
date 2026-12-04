import type { Metadata } from 'next'
import { useTranslations } from 'next-intl'
import type { PropsWithChildren } from 'react'
import { Link } from '@/i18n/navigation'
import { LocaleSwitcher } from '../../_components/locale-switcher'
import {
	getLocaleStaticParams,
	SiteDocument,
} from '../../_components/site-document'
import { ThemeToggle } from '../../_components/theme-toggle'
import '@/app/globals.css'
import './theme.css'

export function generateStaticParams() {
	return getLocaleStaticParams()
}

export const metadata: Metadata = {
	title: { default: 'Lega', template: '%s | Lega' },
}

export default function LegaLayout({ children }: PropsWithChildren) {
	const navigation = useTranslations('Navigation')
	const t = useTranslations('Lega')

	return (
		<SiteDocument>
			<header
				className={'flex flex-wrap items-center justify-between gap-4 p-4'}
			>
				<nav className={'flex gap-4'}>
					<Link href={'/'}>{navigation('home')}</Link>
					<Link href={'/guide'}>{t('guide')}</Link>
				</nav>
				<div className={'flex gap-2'}>
					<LocaleSwitcher />
					<ThemeToggle />
				</div>
			</header>
			<main className={'px-4 py-8'}>{children}</main>
		</SiteDocument>
	)
}
