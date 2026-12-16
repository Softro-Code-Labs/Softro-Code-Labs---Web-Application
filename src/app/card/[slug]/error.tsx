'use client';

export default function ErrorCard() {
  return <article><h1>Unable to load card</h1><p>Please check your connection or try again later.</p><button className="dc-save" onClick={() => location.reload()}>Try again</button><a href="/contact">Contact Softro Code Labs</a></article>;
}
