import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'

export function SiteNotFound() {
	const t = useTranslations('NotFound')

	return (
		<div>
			<h1>{t('title')}</h1>
			<p>{t('description')}</p>
			<Link href={'/'}>{t('returnHomeLink')}</Link>
		</div>
	)
}
