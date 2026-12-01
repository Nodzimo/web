import { SidebarTrigger } from '@nodzimo/ui/client'
import { useTranslations } from 'next-intl'
import { LocaleSwitcher } from './locale-switcher'
import { ThemeToggle } from './theme-toggle'

export function Header() {
	const t = useTranslations('Header')

	return (
		<header
			className={
				'sticky top-0 z-10 flex items-center justify-between gap-2 bg-nui-card p-2'
			}
		>
			<div className={'flex min-w-0 items-center gap-2'}>
				<SidebarTrigger className={'shrink-0'} />
				<span className={'truncate'}>{t('header')}</span>
			</div>
			<div className={'flex shrink-0 gap-2'}>
				<LocaleSwitcher />
				<ThemeToggle />
			</div>
		</header>
	)
}
