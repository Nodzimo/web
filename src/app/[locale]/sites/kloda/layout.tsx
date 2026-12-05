import type { Metadata } from 'next'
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
	title: { default: 'Kloda', template: '%s | Kloda' },
}

export default function KlodaLayout({ children }: PropsWithChildren) {
	return (
		<SiteDocument>
			<header
				className={
					'flex flex-wrap items-center justify-between gap-4 px-6 py-4'
				}
			>
				<Link className={'font-nui-heading text-lg font-semibold'} href={'/'}>
					Kloda
				</Link>
				<div className={'flex gap-2'}>
					<LocaleSwitcher />
					<ThemeToggle />
				</div>
			</header>
			<main className={'grid flex-1 place-items-center px-6 py-16'}>
				{children}
			</main>
		</SiteDocument>
	)
}
