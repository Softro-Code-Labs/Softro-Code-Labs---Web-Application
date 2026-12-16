'use client';

import { useEffect, useState } from 'react';
import { sourceOf } from '@/lib/cards/profile';
import { ArrowUpRight } from '@/components/icons';
export function Actions({
  slug,
  url,
  share
}: {
  slug: string;
  url: string;
  share: boolean;
}) {
  const [message, setMessage] = useState('');
  useEffect(() => {
    const source = sourceOf(new URLSearchParams(location.search).get('source'));
    function track(event: string) {
      void fetch('/api/cards/' + slug + '/events', {
        method: 'POST',
        keepalive: true,
        body: JSON.stringify({
          source,
          event
        }),
        headers: {
          'Content-Type': 'application/json'
        }
      }).catch(() => {});
    }
    let recorded = false;
    function visible() {
      if (document.visibilityState === 'visible' && !recorded) {
        recorded = true;
        track('view');
      }
    }
    function click(e: MouseEvent) {
      const key = e.target instanceof Element && e.target.closest<HTMLElement>('[data-event]')?.dataset.event;
      if (key) track(key);
    }
    const timer = setTimeout(visible, 120);
    document.addEventListener('visibilitychange', visible);
    document.addEventListener('click', click, true);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', visible);
      document.removeEventListener('click', click, true);
    };
  }, [slug]);
  async function send() {
    try {
      if (navigator.share) {
        await navigator.share({
          url
        });
        return;
      }
      await navigator.clipboard.writeText(url);
      setMessage('Link copied');
    } catch (e) {
      if ((e as Error).name !== 'AbortError') setMessage(url);
    }
  }
  return share ? <div><button type="button" data-event="share" onClick={send}>Share <ArrowUpRight size={17} /></button><output>{message}</output></div> : null;
}
