import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'

export default function IndexPage() {
	const t = useTranslations('IndexPage')

	return (
		<div className={'flex flex-col gap-2'}>
			<Link href={'/test'}>{t('testPageLink')}</Link>
			<h1 className={'text-2xl font-bold'}>{t('title')}</h1>
			<blockquote className={'whitespace-pre-line'}>
				{t('description')}
			</blockquote>
		</div>
	)
}
