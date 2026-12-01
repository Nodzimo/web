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
import { getTranslations } from 'next-intl/server'

export async function generateMetadata(): Promise<Metadata> {
	const t = await getTranslations('ProjectsPage')
	return { description: t('description'), title: t('title') }
}

export default function ProjectsPage() {
	const t = useTranslations('ProjectsPage')

	return (
		<div className={'w-full max-w-5xl self-start px-4 py-8 sm:px-6 sm:py-12'}>
			<h1 className={'mb-6 font-nui-heading text-3xl font-semibold'}>
				{t('title')}
			</h1>
			<ul className={'max-w-md'}>
				<li>
					<Card>
						<CardHeader>
							<CardTitle>
								<h2 className={'flex items-center gap-2'}>
									<NodzimoSymbolIcon className={'size-5 shrink-0'} />
									Nodzimo UI
								</h2>
							</CardTitle>
							<CardAction>
								<Badge variant={'secondary'}>{t('published')}</Badge>
							</CardAction>
							<CardDescription>{t('nodzimoUi.description')}</CardDescription>
						</CardHeader>
						<CardFooter>
							<a href={'https://ui.nodzimo.com'}>
								{t('nodzimoUi.storybookLink')}
							</a>
						</CardFooter>
					</Card>
				</li>
			</ul>
		</div>
	)
}
