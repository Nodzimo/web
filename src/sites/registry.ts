import type { SiteHref } from './urls'

type Site = {
	id: string
	hostname: string
	localHostname: string
	htmlAlternates: boolean
	sitemapPaths: readonly SiteHref[] | null
}

export const SITES = {
	hub: {
		hostname: 'nodzimo.com',
		htmlAlternates: false,
		id: 'hub',
		localHostname: 'localhost',
		sitemapPaths: null, // The hub keeps its existing sitemap entries
	},
	lega: {
		hostname: 'lega.nodzimo.com',
		htmlAlternates: true,
		id: 'lega',
		localHostname: 'lega.localhost',
		sitemapPaths: ['/', '/guide'],
	},
} satisfies Record<string, Site>

const sitesByHost = new Map<string, Site>(
	Object.values(SITES).flatMap((site) => [
		[site.hostname, site],
		[site.localHostname, site],
	]),
)

export function getSiteByHost(host: string | null) {
	const hostname = host?.toLowerCase().split(':')[0]

	return (hostname && sitesByHost.get(hostname)) || SITES.hub
}
