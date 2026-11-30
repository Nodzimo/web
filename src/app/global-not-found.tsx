import clsx from 'clsx'
import type { Metadata } from 'next'
import { fontVariables } from './_lib'
import '@nodzimo/ui/styles.css'
import './globals.css'

export const metadata: Metadata = {
	title: '404 | Nodzimo',
}

export default function GlobalNotFound() {
	return (
		<html className={clsx(fontVariables, 'h-full')} lang={'en'}>
			<body
				className={
					'flex min-h-full flex-col items-center justify-center bg-red-500 font-bold'
				}
			>
				<h1 className={'font-mono text-9xl'}>404</h1>
				<a
					className={'text-4xl text-white decoration-white underline-offset-8'}
					href={'/'}
				>
					Nodzimo.com
				</a>
			</body>
		</html>
	)
}
