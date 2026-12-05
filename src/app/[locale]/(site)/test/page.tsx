import { Card } from '@nodzimo/ui'
import { Button } from '@nodzimo/ui/client'
import type { Metadata } from 'next'
import { useTranslations } from 'next-intl'
import { getLocale, getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { SITES } from '@/sites/registry'
import { getSiteAlternates } from '@/sites/urls'
import { ThrowErrorButton } from './_components/throw-error-button'

export async function generateMetadata(): Promise<Metadata> {
	const t = await getTranslations('TestPage')

	return {
		alternates: getSiteAlternates(SITES.hub, '/test', await getLocale()),
		title: t('title'),
	}
}

export default function TestPage() {
	const t = useTranslations('TestPage')

	return (
		<div className={'flex flex-col gap-10'}>
			<Button>Web B</Button>
			<Card>Web C</Card>
			<Link href={'/'}>{t('indexPageLink')}</Link>
			<ThrowErrorButton
				errorMessage={t('testError')}
				label={t('throwErrorButton')}
			/>
			<a href={'/sitemap.xml'}>Sitemap.xml</a>
			<a href={'/robots.txt'}>Robots.txt</a>
			<p>{t('pangram')}</p>
			<p>{t('alphabetUppercase')}</p>
			<p>{t('alphabetLowercase')}</p>
			<p>0 1 2 3 4 5 6 7 8 9</p>
			<p>ilI1L g oO0Q СФ</p>
			<p>
				:D :-) ^^ : ) TT :) :o :O :0 :P xD :| :/ :\ :3 {'>'}:E o_O 0_0 ))) {'<'}
				3 .!. :'(
			</p>
			<p>₿ ₽ ₹ $ ¢ € £ ¥ ¤</p>
			<p>ƒ ☭ © ® ™ ´ · ˆ ˚ ˜</p>
			<p>⌀ ∞ √ ° % ¹ ² ³ ¼ ½ ¾ + - = ≠ × ÷ ±</p>
			<p>{'< > { }'}</p>
			<p>~ / @ [ \ ] | ^ ¦ _ `</p>
			<p>§ • … ? ... ! " # № & ' ( ) * . , : ;</p>
			<p>‐ ‑ ‒ – —</p>
			<p>‹ › « » ‘ ’ ‚ “ ” „</p>
			<p>← → ↑ ↓ ▲ ▼ ↻ ↺</p>
			<p>✓ ✔ 🗸 ✖ ✗ ✘ ☒</p>
		</div>
	)
}
