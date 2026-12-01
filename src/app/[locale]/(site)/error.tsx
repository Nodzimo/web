'use client' // Error boundaries must be Client Components

import { useTranslations } from 'next-intl'
import { useEffect } from 'react'
import { getErrorDetails } from '@/app/_lib/error-details'

type Props = {
	error: unknown
	retry: () => void
}

export default function ErrorPage({ error, retry }: Props) {
	const t = useTranslations('ErrorPage')
	const errorDetails = getErrorDetails(error)

	useEffect(() => {
		// Log the error to an error reporting service
		console.error(error)
	}, [error])

	return (
		<div>
			<h2>{t('somethingWentWrong')}</h2>
			{errorDetails?.digest && (
				<p>
					{t('errorDigest')}
					{errorDetails.digest}
				</p>
			)}
			{errorDetails?.message && (
				<details>
					<summary>{t('errorMessage')}</summary>
					<p className={'font-mono wrap-anywhere'}>{errorDetails.message}</p>
				</details>
			)}
			{errorDetails?.stack && (
				<details>
					<summary>{t('errorStack')}</summary>
					<p className={'font-mono wrap-anywhere'}>{errorDetails.stack}</p>
				</details>
			)}
			<button
				onClick={retry} // Attempt to recover by re-fetching and re-rendering the segment
				type={'button'}
			>
				{t('tryAgain')}
			</button>
		</div>
	)
}
