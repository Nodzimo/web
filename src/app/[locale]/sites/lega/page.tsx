import { useTranslations } from 'next-intl'
import { Link } from '@/i18n/navigation'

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
