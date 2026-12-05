import type { SiteHref } from './urls'

type Site = {
	id: string
	hostname: string
	localHostname: string
	sitemapPaths: readonly SiteHref[]
}

export const SITES = {
	hub: {
		hostname: 'nodzimo.com',
		id: 'hub',
		localHostname: 'localhost',
		sitemapPaths: ['/', '/projects', '/projects/nodzimo-ui', '/test'],
	},
	kloda: {
		hostname: 'kloda.nodzimo.com',
		id: 'kloda',
		localHostname: 'kloda.localhost',
		sitemapPaths: ['/'],
	},
	lega: {
		hostname: 'lega.nodzimo.com',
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
