import type { Metadata } from 'next'
import { useTranslations } from 'next-intl'
import { getLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { SITES } from '@/sites/registry'
import { getSiteAlternates } from '@/sites/urls'

export async function generateMetadata(): Promise<Metadata> {
	return { alternates: getSiteAlternates(SITES.lega, '/', await getLocale()) }
}

export default function LegaPage() {
	const t = useTranslations('Lega')

	return (
		<div className={'flex flex-col gap-4'}>
			<h1 className={'font-nui-heading text-3xl font-semibold'}>Lega</h1>
			<Link className={'w-fit'} href={'/guide'}>
				{t('guide')}
			</Link>
		</div>
	)
}
