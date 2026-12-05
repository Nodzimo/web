import type { Locale } from 'next-intl'
import { getPathname } from '@/i18n/navigation'
import { routing } from '@/i18n/routing'

export type SiteHref = keyof typeof routing.pathnames

export function getSiteOrigin(site: { hostname: string }) {
	return `https://${site.hostname}`
}

export function getSiteUrl(
	site: { hostname: string },
	href: SiteHref,
	locale: Locale,
) {
	return getSiteOrigin(site) + getPathname({ href, locale })
}

export function getSiteAlternates(
	site: { hostname: string },
	href: SiteHref,
	locale: Locale,
) {
	const defaultLocale = routing.defaultLocale
	const defaultPathname = getPathname({ href, locale: defaultLocale })
	const localePrefix = `/${defaultLocale}`

	const languageDetectionPath =
		defaultPathname.slice(localePrefix.length) || '/'

	const localizedUrls = Object.fromEntries(
		routing.locales.map((locale) => [locale, getSiteUrl(site, href, locale)]),
	)

	return {
		canonical: getSiteUrl(site, href, locale),
		languages: {
			...localizedUrls,
			'x-default': getSiteOrigin(site) + languageDetectionPath,
		},
	}
}
