'use client'

import {
	Sidebar,
	SidebarContent,
	SidebarGroup,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	useDirection,
	useSidebar,
} from '@nodzimo/ui/client'
import { Link, usePathname } from '@/i18n/navigation'

type Props = {
	homeLabel: string
	projectsLabel: string
}

export function AppSidebar({ homeLabel, projectsLabel }: Props) {
	const direction = useDirection()
	const { setOpenMobile } = useSidebar()
	const pathname = usePathname()

	const items = [
		{ href: '/', label: homeLabel },
		{ href: '/projects', label: projectsLabel },
	] as const

	return (
		<Sidebar dir={direction} side={direction === 'rtl' ? 'right' : 'left'}>
			<SidebarContent>
				<SidebarGroup>
					<SidebarMenu>
						{items.map(({ href, label }) => {
							const isCurrentPage = pathname === href

							const isActive =
								isCurrentPage ||
								(href === '/projects' && pathname.startsWith('/projects/'))

							return (
								<SidebarMenuItem key={href}>
									<SidebarMenuButton
										className={'no-underline'}
										isActive={isActive}
										render={
											<Link
												aria-current={isCurrentPage ? 'page' : undefined}
												href={href}
												onNavigate={() => setOpenMobile(false)}
											/>
										}
									>
										<span>{label}</span>
									</SidebarMenuButton>
								</SidebarMenuItem>
							)
						})}
					</SidebarMenu>
				</SidebarGroup>
			</SidebarContent>
		</Sidebar>
	)
}
