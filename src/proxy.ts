import { type NextRequest, NextResponse } from 'next/server'
import { hasLocale } from 'next-intl'
import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'

const handleLocaleRouting = createMiddleware(routing)

const projectSitesByHost = new Map([
	['lega.localhost', 'lega'],
	['lega.nodzimo.com', 'lega'],
])

export function proxy(request: NextRequest) {
	const [, firstSegment, secondSegment] = request.nextUrl.pathname.split('/')

	if (firstSegment === 'sites' || secondSegment === 'sites') {
		return new NextResponse(null, { status: 404 })
	}

	const response = handleLocaleRouting(request)
	const hostname = request.headers.get('host')?.toLowerCase().split(':')[0]
	const projectSite = hostname && projectSitesByHost.get(hostname)

	if (!projectSite || !response.ok) {
		return response
	}

	const url = new URL(
		response.headers.get('x-middleware-rewrite') ?? request.url,
	)

	const [, locale, ...segments] = url.pathname.split('/')

	if (!hasLocale(routing.locales, locale)) {
		return new NextResponse(null, { status: 404 })
	}

	url.pathname = `/${[locale, 'sites', projectSite, ...segments].join('/')}`

	return NextResponse.rewrite(url, { headers: response.headers })
}

// noinspection JSUnusedGlobalSymbols
export const config = {
	// Match all pathnames except for
	// - … if they start with `/api`, `/trpc`, `/_next` or `/_vercel`
	// - … the ones containing a dot (e.g. `favicon.ico`)
	matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
}
