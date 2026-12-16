import { endpoint } from '@/lib/cards/server';
import { events, sourceOf, validSlug } from '@/lib/cards/profile';
import { site } from '@/content/site';
export async function POST(req: Request, {
  params
}: {
  params: Promise<{
    slug: string;
  }>;
}) {
  const {
    slug
  } = await params;
  const origin = req.headers.get('origin');
  if (origin !== site.url && origin !== new URL(req.url).origin) return new Response(null, {
    status: 403
  });
  const size = Number(req.headers.get('content-length'));
  if (!validSlug(slug) || !size || size > 256) return new Response(null, {
    status: 400
  });
  const data = await req.json().catch(() => null);
  if (!events.includes(data?.event) || typeof data.source !== 'string') return new Response(null, {
    status: 400
  });
  const key = process.env.CARD_EVENT_KEY;
  if (key && key.length >= 32) {
    const source = data.source === 'direct' ? 'direct' : sourceOf(data.source);
    try {
      await fetch(endpoint(slug), {
        method: 'POST',
        headers: {
          'x-card-key': key,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          source,
          event: data.event
        }),
        redirect: 'error',
        signal: AbortSignal.timeout(2500)
      });
    } catch {/* Analytics are best effort. */}
  }
  return new Response(null, {
    status: 204
  });
}
