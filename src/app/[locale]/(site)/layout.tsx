import type { Metadata } from 'next'
import { getLocale, getMessages, getTranslations } from 'next-intl/server'
import type { PropsWithChildren } from 'react'
import {
	getLocaleStaticParams,
	SiteDocument,
} from '../_components/site-document'
import { AppSidebar } from './_components/app-sidebar'
import { AppSidebarProvider } from './_components/app-sidebar-provider'
import { Footer } from './_components/footer'
import { Header } from './_components/header'
import { Main } from './_components/main'
import '@/app/globals.css'

export function generateStaticParams() {
	return getLocaleStaticParams()
}

export async function generateMetadata(): Promise<Metadata> {
	const locale = await getLocale()
	const t = await getTranslations('Metadata')
	const title = t('title')

	return {
		description: t('description'),
		title: {
			default: title,
			template: `%s | ${title} | ${locale.toUpperCase()}`,
		},
	}
}

export default async function SiteLayout({ children }: PropsWithChildren) {
	const { Metadata, Navigation } = await getMessages()

	return (
		<SiteDocument>
			<AppSidebarProvider>
				<AppSidebar
					homeLabel={Metadata.title}
					projectsLabel={Navigation.projects}
				/>
				<div className={'flex min-w-0 flex-1 flex-col'}>
					<Header />
					<Main>{children}</Main>
					<Footer />
				</div>
			</AppSidebarProvider>
		</SiteDocument>
	)
}
