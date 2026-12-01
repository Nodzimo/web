'use client'

import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from '@nodzimo/ui/client'
import { Link, usePathname } from '@/i18n/navigation'
import { NODZIMO_UI_NAME } from '../projects/nodzimo-ui/project'

type Props = {
	fallbackLabel: string
	homeLabel: string
	label: string
	projectsLabel: string
}

export function HeaderBreadcrumbs({
	fallbackLabel,
	homeLabel,
	label,
	projectsLabel,
}: Props) {
	const pathname = usePathname()
	const isProject = pathname === '/projects/nodzimo-ui'

	if (pathname !== '/projects' && !isProject) {
		return (
			<span className={'col-start-2 row-start-1 truncate'}>
				{fallbackLabel}
			</span>
		)
	}

	return (
		<Breadcrumb
			aria-label={label}
			className={
				'col-span-full row-start-2 sm:col-span-1 sm:col-start-2 sm:row-start-1'
			}
		>
			<BreadcrumbList>
				<BreadcrumbItem>
					<BreadcrumbLink render={<Link href={'/'} />}>
						{homeLabel}
					</BreadcrumbLink>
				</BreadcrumbItem>
				<BreadcrumbSeparator />
				{isProject ? (
					<>
						<BreadcrumbItem>
							<BreadcrumbLink render={<Link href={'/projects'} />}>
								{projectsLabel}
							</BreadcrumbLink>
						</BreadcrumbItem>
						<BreadcrumbSeparator />
						<BreadcrumbItem>
							<BreadcrumbPage>{NODZIMO_UI_NAME}</BreadcrumbPage>
						</BreadcrumbItem>
					</>
				) : (
					<BreadcrumbItem>
						<BreadcrumbPage>{projectsLabel}</BreadcrumbPage>
					</BreadcrumbItem>
				)}
			</BreadcrumbList>
		</Breadcrumb>
	)
}
