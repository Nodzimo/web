import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { getSiteByHost } from '@/sites/registry'
import { getSiteOrigin } from '@/sites/urls'

export default async function robots(): Promise<MetadataRoute.Robots> {
	const site = getSiteByHost((await headers()).get('host'))

	return {
		rules: {
			allow: '/',
			userAgent: '*',
		},
		sitemap: `${getSiteOrigin(site)}/sitemap.xml`,
	}
}
