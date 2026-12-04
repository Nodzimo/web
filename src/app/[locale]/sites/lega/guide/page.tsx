import type { Metadata } from 'next'
import { useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'

export async function generateMetadata(): Promise<Metadata> {
	const t = await getTranslations('Lega')
	return { title: t('guide') }
}

export default function LegaGuidePage() {
	const t = useTranslations('Lega')
	return (
		<h1 className={'font-nui-heading text-3xl font-semibold'}>{t('guide')}</h1>
	)
}
