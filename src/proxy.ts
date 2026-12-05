import { type NextRequest, NextResponse } from 'next/server'
import { hasLocale } from 'next-intl'
import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'
import { getSiteByHost, SITES } from './sites/registry'

const handleLocaleRouting = createMiddleware(routing)

const handleLocaleRoutingWithoutHeaderAlternates = createMiddleware({
	...routing,
	alternateLinks: false,
})

export function proxy(request: NextRequest) {
	const { pathname } = request.nextUrl
	const [firstSegment, secondSegment] = pathname.slice(1).split('/')

	if (firstSegment === 'sites' || secondSegment === 'sites') {
		return new NextResponse(null, { status: 404 })
	}

	const site = getSiteByHost(request.headers.get('host'))

	const response = site.htmlAlternates
		? handleLocaleRoutingWithoutHeaderAlternates(request)
		: handleLocaleRouting(request)

	if (site === SITES.hub || !response.ok) {
		return response
	}

	const url = new URL(
		response.headers.get('x-middleware-rewrite') ?? request.url,
	)

	const [locale] = url.pathname.slice(1).split('/')

	if (!hasLocale(routing.locales, locale)) {
		return new NextResponse(null, { status: 404 })
	}

	const localePrefix = `/${locale}`
	const pagePath = url.pathname.slice(localePrefix.length)
	url.pathname = `${localePrefix}/sites/${site.id}${pagePath}`

	return NextResponse.rewrite(url, { headers: response.headers })
}

// noinspection JSUnusedGlobalSymbols
export const config = {
	// Match all pathnames except for
	// - … if they start with `/api`, `/trpc`, `/_next` or `/_vercel`
	// - … the ones containing a dot (e.g. `favicon.ico`)
	matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
}
