import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import type { Locale } from 'next-intl'
import { routing } from '@/i18n/routing'
import { getSiteByHost, SITES } from '@/sites/registry'
import { getSiteUrl, type SiteHref } from '@/sites/urls'

const HUB_SITEMAP_LAST_MODIFIED = new Date()

type SitemapEntry = MetadataRoute.Sitemap[number]

type SitemapRoute = {
	href: SiteHref
} & Pick<SitemapEntry, 'changeFrequency' | 'priority'>

const SITEMAP_ROUTES = [
	{
		changeFrequency: 'daily',
		href: '/',
		priority: 1,
	},
	{
		changeFrequency: 'weekly',
		href: '/projects',
		priority: 0.8,
	},
	{
		changeFrequency: 'weekly',
		href: '/projects/nodzimo-ui',
		priority: 0.6,
	},
	{
		changeFrequency: 'weekly',
		href: '/test',
		priority: 0.1,
	},
] as const satisfies readonly SitemapRoute[]

type LanguageAlternates = Record<Locale, string>

function getLanguageAlternates(href: SiteHref): LanguageAlternates {
	return Object.fromEntries(
		routing.locales.map((locale: Locale): [Locale, string] => {
			return [locale, getSiteUrl(SITES.hub, href, locale)]
		}),
	) as LanguageAlternates
}

function getHubSitemap(): MetadataRoute.Sitemap {
	return SITEMAP_ROUTES.map(
		({ href, changeFrequency, priority }): SitemapEntry => {
			return {
				alternates: {
					languages: getLanguageAlternates(href),
				},
				changeFrequency,
				lastModified: HUB_SITEMAP_LAST_MODIFIED,
				priority,
				url: getSiteUrl(SITES.hub, href, routing.defaultLocale),
			}
		},
	)
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const site = getSiteByHost((await headers()).get('host'))

	if (!site.sitemapPaths) {
		return getHubSitemap()
	}

	return site.sitemapPaths.flatMap((href) =>
		routing.locales.map((locale) => ({ url: getSiteUrl(site, href, locale) })),
	)
}
