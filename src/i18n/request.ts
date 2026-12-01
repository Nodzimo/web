import { notFound } from 'next/navigation'
import * as rootParams from 'next/root-params'
import { type Formats, hasLocale } from 'next-intl'
import { getRequestConfig } from 'next-intl/server'
import { routing } from './routing'

export default getRequestConfig(async ({ locale: localeOverride }) => {
	const locale = localeOverride ?? (await rootParams.locale())

	if (!hasLocale(routing.locales, locale)) {
		notFound()
	}

	return {
		formats,
		locale,
		messages: (await import(`../../messages/${locale}.json`)).default,
	}
})

export const formats = {
	dateTime: {
		short: {
			day: 'numeric',
			month: 'short',
			year: 'numeric',
		},
	},
	displayName: {
		region: {
			type: 'region',
		},
	},
	list: {
		enumeration: {
			style: 'long',
			type: 'conjunction',
		},
	},
	number: {
		precise: {
			maximumFractionDigits: 5,
		},
	},
} satisfies Formats
