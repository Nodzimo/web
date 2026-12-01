import { type NextRequest, NextResponse } from 'next/server'
import { hasLocale } from 'next-intl'
import createMiddleware from 'next-intl/middleware'
// noinspection ES6PreferShortImport
import { routing } from './i18n/routing'

const handleLocaleRouting = createMiddleware(routing)

export function proxy(request: NextRequest) {
	const [, firstSegment, secondSegment] = request.nextUrl.pathname.split('/')

	if (firstSegment === 'project-sites' || secondSegment === 'project-sites') {
		return new NextResponse(null, { status: 404 })
	}

	const response = handleLocaleRouting(request)
	const hostname = request.headers.get('host')?.toLowerCase().split(':')[0]

	if (hostname !== 'lega.localhost' || !response.ok) {
		return response
	}

	const url = new URL(
		response.headers.get('x-middleware-rewrite') ?? request.url,
	)

	const [, locale, ...segments] = url.pathname.split('/')
	const publicPath = segments.join('/')

	if (
		!hasLocale(routing.locales, locale) ||
		(publicPath !== '' && publicPath !== 'guide')
	) {
		return new NextResponse(null, { status: 404 })
	}

	url.pathname = `/${locale}/project-sites/lega${publicPath ? `/${publicPath}` : ''}`

	return NextResponse.rewrite(url, { headers: response.headers })
}

// noinspection JSUnusedGlobalSymbols
export const config = {
	// Match all pathnames except for
	// - … if they start with `/api`, `/trpc`, `/_next` or `/_vercel`
	// - … the ones containing a dot (e.g. `favicon.ico`)
	matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
}
