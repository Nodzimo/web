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
}

export function AppSidebar({ homeLabel }: Props) {
	const direction = useDirection()
	const { setOpenMobile } = useSidebar()
	const isHome = usePathname() === '/'

	return (
		<Sidebar dir={direction} side={direction === 'rtl' ? 'right' : 'left'}>
			<SidebarContent>
				<SidebarGroup>
					<SidebarMenu>
						<SidebarMenuItem>
							<SidebarMenuButton
								className={'no-underline'}
								isActive={isHome}
								render={
									<Link href={'/'} onNavigate={() => setOpenMobile(false)} />
								}
							>
								<span>{homeLabel}</span>
							</SidebarMenuButton>
						</SidebarMenuItem>
					</SidebarMenu>
				</SidebarGroup>
			</SidebarContent>
		</Sidebar>
	)
}
