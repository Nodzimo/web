'use client' // Error boundaries must be Client Components

import clsx from 'clsx'
import { getErrorDetails } from './_lib/error-details'
import { fontVariables } from './_lib/fonts'
import './globals.css'

type Props = {
	error: unknown
	retry: () => void
}

export default function GlobalError({ error, retry }: Props) {
	const errorDetails = getErrorDetails(error)

	return (
		// global-error must include html and body tags
		<html className={clsx(fontVariables, 'h-full')} lang={'en'}>
			<head>
				<title>Error | Nodzimo</title>
			</head>
			<body
				className={
					'flex min-h-full flex-col items-center justify-center bg-red-500'
				}
			>
				<h1 className={'font-mono text-6xl font-bold'}>ERROR</h1>
				<main className={'flex flex-col gap-2 text-white'}>
					<h2>Something went wrong!</h2>
					<button
						className={'rounded bg-white py-1 text-black'}
						onClick={retry}
						type={'button'}
					>
						Try again
					</button>
					{errorDetails?.digest && <p>Error code: {errorDetails.digest}</p>}
					{errorDetails?.message && (
						<details>
							<summary>Error message</summary>
							<p className={'font-mono wrap-anywhere'}>
								{errorDetails.message}
							</p>
						</details>
					)}
					{errorDetails?.stack && (
						<details>
							<summary>Error stack</summary>
							<p className={'font-mono wrap-anywhere'}>{errorDetails.stack}</p>
						</details>
					)}
				</main>
			</body>
		</html>
	)
}
