import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { routing } from '@/i18n/routing'
import { getSiteByHost } from '@/sites/registry'
import { getSiteUrl } from '@/sites/urls'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const site = getSiteByHost((await headers()).get('host'))

	return site.sitemapPaths.flatMap((href) =>
		routing.locales.map((locale) => ({ url: getSiteUrl(site, href, locale) })),
	)
}
