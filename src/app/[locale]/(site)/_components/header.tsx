import { SidebarTrigger } from '@nodzimo/ui/client'
import { useTranslations } from 'next-intl'
import { LocaleSwitcher } from '../../_components/locale-switcher'
import { ThemeToggle } from '../../_components/theme-toggle'
import { HeaderBreadcrumbs } from './header-breadcrumbs'

export function Header() {
	const t = useTranslations('Header')
	const navigation = useTranslations('Navigation')

	return (
		<header
			className={
				'sticky top-0 z-10 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 bg-nui-card p-2'
			}
		>
			<SidebarTrigger className={'col-start-1 row-start-1'} />
			<HeaderBreadcrumbs
				fallbackLabel={t('header')}
				homeLabel={navigation('home')}
				label={navigation('breadcrumb')}
				projectsLabel={navigation('projects')}
			/>
			<div className={'col-start-3 row-start-1 flex gap-2'}>
				<LocaleSwitcher />
				<ThemeToggle />
			</div>
		</header>
	)
}
