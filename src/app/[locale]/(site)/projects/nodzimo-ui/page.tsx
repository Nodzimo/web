import { NodzimoSymbolIcon } from '@nodzimo/ui'
import type { Metadata } from 'next'
import { useTranslations } from 'next-intl'
import { getLocale, getTranslations } from 'next-intl/server'
import { SITES } from '@/sites/registry'
import { getSiteAlternates } from '@/sites/urls'
import { NODZIMO_UI_NAME } from './project'

export async function generateMetadata(): Promise<Metadata> {
	const t = await getTranslations('NodzimoUiProject')

	return {
		alternates: getSiteAlternates(
			SITES.hub,
			'/projects/nodzimo-ui',
			await getLocale(),
		),
		description: t('description'),
		title: NODZIMO_UI_NAME,
	}
}

export default function NodzimoUiPage() {
	const t = useTranslations('NodzimoUiProject')

	return (
		<article
			className={'w-full max-w-5xl self-start px-4 py-8 sm:px-6 sm:py-12'}
		>
			<div className={'flex max-w-prose flex-col gap-4'}>
				<h1
					className={
						'flex items-center gap-3 font-nui-heading text-3xl font-semibold'
					}
				>
					<NodzimoSymbolIcon className={'size-7 shrink-0'} />
					{NODZIMO_UI_NAME}
				</h1>
				<p>{t('description')}</p>
				<p>{t('usage')}</p>
				<ul className={'flex flex-wrap gap-4'}>
					<li>
						<a href={'https://ui.nodzimo.com'}>{t('storybookLink')}</a>
					</li>
					<li>
						<a href={'https://github.com/Nodzimo/ui'}>{t('sourceLink')}</a>
					</li>
				</ul>
			</div>
		</article>
	)
}
