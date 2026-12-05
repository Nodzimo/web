import {
	Card,
	CardAction,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
	NodzimoSymbolIcon,
} from '@nodzimo/ui'
import { Badge } from '@nodzimo/ui/client'
import type { Metadata } from 'next'
import { useTranslations } from 'next-intl'
import { getLocale, getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { SITES } from '@/sites/registry'
import { getSiteAlternates } from '@/sites/urls'
import { NODZIMO_UI_NAME } from './nodzimo-ui/project'

export async function generateMetadata(): Promise<Metadata> {
	const t = await getTranslations('ProjectsPage')
	const navigation = await getTranslations('Navigation')

	return {
		alternates: getSiteAlternates(SITES.hub, '/projects', await getLocale()),
		description: t('description'),
		title: navigation('projects'),
	}
}

export default function ProjectsPage() {
	const t = useTranslations('ProjectsPage')
	const navigation = useTranslations('Navigation')
	const project = useTranslations('NodzimoUiProject')

	return (
		<div className={'w-full max-w-5xl self-start px-4 py-8 sm:px-6 sm:py-12'}>
			<h1 className={'mb-6 font-nui-heading text-3xl font-semibold'}>
				{navigation('projects')}
			</h1>
			<ul className={'max-w-md'}>
				<li>
					<Card>
						<CardHeader>
							<CardTitle>
								<h2 className={'flex items-center gap-2'}>
									<NodzimoSymbolIcon className={'size-5 shrink-0'} />
									{NODZIMO_UI_NAME}
								</h2>
							</CardTitle>
							<CardAction>
								<Badge variant={'secondary'}>{t('published')}</Badge>
							</CardAction>
							<CardDescription>{project('description')}</CardDescription>
						</CardHeader>
						<CardFooter>
							<Link href={'/projects/nodzimo-ui'}>{t('projectLink')}</Link>
						</CardFooter>
					</Card>
				</li>
			</ul>
		</div>
	)
}
