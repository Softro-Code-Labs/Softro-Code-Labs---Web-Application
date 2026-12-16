import { cache } from 'react';
import { validSlug, publicCard } from './profile';
export function configured() {
  return !!process.env.CARD_ERP_ORIGIN && (process.env.CARD_READ_KEY?.length ?? 0) >= 32;
}
export function endpoint(slug: string) {
  if (!validSlug(slug)) throw Error('Invalid employee URL');
  const url = new URL('/api/cards/' + slug, process.env.CARD_ERP_ORIGIN);
  if (url.protocol !== 'https:' && !['localhost', '127.0.0.1'].includes(url.hostname)) throw Error('Use an HTTPS ERP origin');
  return url;
}
export const getCard = cache(async (slug: string) => {
  if (!validSlug(slug) || !configured()) return null;
  const response = await fetch(endpoint(slug), {
    headers: {
      'x-card-key': process.env.CARD_READ_KEY!
    },
    cache: 'no-store',
    redirect: 'error',
    signal: AbortSignal.timeout(5000)
  });
  if (response.status === 404) return null;
  if (!response.ok) throw Error('Card service unavailable');
  return publicCard(await response.json());
});
