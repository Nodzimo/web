'use client'

import { SIDEBAR_COOKIE_NAME, SidebarProvider } from '@nodzimo/ui/client'
import { type PropsWithChildren, useState, useSyncExternalStore } from 'react'

// The cookie only seeds the provider. Interactions update local state directly.
const subscribe = () => () => {}

const shouldOpenFromCookie = () =>
	!document.cookie
		.split(';')
		.some((cookie) => cookie.trim() === `${SIDEBAR_COOKIE_NAME}=false`)

const isOpenByDefault = () => true

export function AppSidebarProvider({ children }: PropsWithChildren) {
	const savedOpen = useSyncExternalStore(
		subscribe,
		shouldOpenFromCookie,
		isOpenByDefault,
	)

	const [open, setOpen] = useState<boolean>()

	return (
		<SidebarProvider onOpenChange={setOpen} open={open ?? savedOpen}>
			{children}
		</SidebarProvider>
	)
}
