import type { Metadata } from 'next'
import { useTranslations } from 'next-intl'
import { getLocale, getTranslations } from 'next-intl/server'
import { SITES } from '@/sites/registry'
import { getSiteAlternates } from '@/sites/urls'

export async function generateMetadata(): Promise<Metadata> {
	const locale = await getLocale()
	const t = await getTranslations('Lega')

	return {
		alternates: getSiteAlternates(SITES.lega, '/guide', locale),
		title: t('guide'),
	}
}

export default function LegaGuidePage() {
	const t = useTranslations('Lega')
	return (
		<h1 className={'font-nui-heading text-3xl font-semibold'}>{t('guide')}</h1>
	)
}
