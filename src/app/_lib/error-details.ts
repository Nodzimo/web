export function getErrorDetails(error: unknown) {
	if (!(error instanceof Error)) {
		return undefined
	}

	const digest =
		'digest' in error && typeof error.digest === 'string'
			? error.digest
			: undefined

	return { digest, message: error.message, stack: error.stack }
}
