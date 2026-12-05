import type { Metadata } from 'next'
import { getLocale } from 'next-intl/server'
import { SITES } from '@/sites/registry'
import { getSiteAlternates } from '@/sites/urls'

export async function generateMetadata(): Promise<Metadata> {
	return { alternates: getSiteAlternates(SITES.kloda, '/', await getLocale()) }
}

export default function KlodaPage() {
	return (
		<h1
			className={
				'font-nui-heading text-6xl font-semibold text-nui-primary sm:text-8xl'
			}
		>
			Kloda
		</h1>
	)
}
