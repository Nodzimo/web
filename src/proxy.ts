import createMiddleware from 'next-intl/middleware'
// noinspection ES6PreferShortImport
import { routing } from './i18n/routing'

export default createMiddleware(routing)

// noinspection JSUnusedGlobalSymbols
export const config = {
	// Match all pathnames except for
	// - … if they start with `/api`, `/trpc`, `/_next` or `/_vercel`
	// - … the ones containing a dot (e.g. `favicon.ico`)
	matcher: '/((?!api|trpc|_next|_vercel|.*\\..*).*)',
}
