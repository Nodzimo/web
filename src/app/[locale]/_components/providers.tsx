import { DirectionProvider } from '@nodzimo/ui/client'
import { ThemeProvider } from '@wrksz/themes/next'
import { type Messages, NextIntlClientProvider } from 'next-intl'
import type { PropsWithChildren } from 'react'

type Props = PropsWithChildren & {
	direction: 'ltr' | 'rtl'
	messages: Pick<Messages, 'ErrorPage'>
}

export function Providers({ children, direction, messages }: Props) {
	return (
		<ThemeProvider>
			<NextIntlClientProvider messages={messages}>
				<DirectionProvider direction={direction}>{children}</DirectionProvider>
			</NextIntlClientProvider>
		</ThemeProvider>
	)
}
