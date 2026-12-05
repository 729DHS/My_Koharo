import { renderFeedXsl } from '@lib/rss/feed-xsl';
import type { APIContext } from 'astro';
import { defaultLocale, localeList } from '@/i18n/config';

/**
 * RSS preview stylesheet, one static file per locale.
 *
 * - `/rss/feed.xsl`     → default locale
 * - `/rss/feed.en.xsl`  → English
 *
 * Static hosts ignore query strings, so each locale needs its own file.
 */
export function getStaticPaths() {
  return [
    { params: { name: 'feed' } },
    ...localeList.filter((l) => l !== defaultLocale).map((lang) => ({ params: { name: `feed.${lang}` } })),
  ];
}

export async function GET(context: APIContext) {
  const name = String(context.params.name ?? 'feed');
  const locale = name === 'feed' ? defaultLocale : name.replace(/^feed\./, '');

  return new Response(renderFeedXsl(locale), {
    headers: {
      'Content-Type': 'application/xslt+xml; charset=utf-8',
    },
  });
}
