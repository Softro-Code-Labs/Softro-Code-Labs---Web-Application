import { site } from '@/content/site';
import { getCard } from '@/lib/cards/server';
import { contact } from '@/lib/cards/profile';
export async function GET(_: Request, {
  params
}: {
  params: Promise<{
    slug: string;
  }>;
}) {
  const {
    slug
  } = await params;
  const headers = {
    'Cache-Control': 'private, no-store',
    'X-Robots-Tag': 'noindex'
  };
  try {
    const card = await getCard(slug);
    if (!card?.enabled.includes('save')) return new Response(null, {
      status: 404,
      headers
    });
    return new Response(contact(card, site), {
      headers: {
        ...headers,
        'Content-Type': 'text/vcard; charset=utf-8',
        'Content-Disposition': 'attachment; filename="' + slug + '.vcf"'
      }
    });
  } catch {
    return new Response('Please try again later.', {
      status: 503,
      headers
    });
  }
}
