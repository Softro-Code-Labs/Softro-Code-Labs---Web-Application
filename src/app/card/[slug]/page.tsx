import { notFound } from 'next/navigation';
import { site } from '@/content/site';
import { Mark } from '@/components/Logo';
import { ArrowUpRight, Chat, Download, Globe, Mail, Phone, Pin } from '@/components/icons';
import { getCard } from '@/lib/cards/server';
import { Actions } from './actions';
type Props = {
  params: Promise<{
    slug: string;
  }>;
};
export const dynamic = 'force-dynamic';
export async function generateMetadata({
  params
}: Props) {
  const {
    slug
  } = await params;
  const card = await getCard(slug).catch(() => null);
  if (!card) return {
    title: 'Business card unavailable'
  };
  const url = site.url + '/card/' + slug,
    title = card.name + ' | ' + site.name;
  return {
    title,
    alternates: {
      canonical: url
    },
    openGraph: {
      title,
      url,
      description: card.designation + ' at ' + site.name,
      images: ['/og.png']
    }
  };
}
export default async function Page({
  params
}: Props) {
  const {
    slug
  } = await params;
  const c = await getCard(slug);
  if (!c) notFound();
  const has = (key: string) => c.enabled.includes(key);
  const address = site.address.street + ', ' + site.address.town + ', Sri Lanka';
  const links = [['linkedin', 'Connect on LinkedIn', c.linkedin], ['instagram', 'Instagram', c.instagram], ['facebook', 'Facebook', c.facebook], ['meeting', 'Schedule a meeting', c.meeting], ['brochure', 'Download company profile', c.brochure], ['services', 'Our services', '/services'], ['work', 'View our work', '/work'], ['quote', 'Request a quotation', '/contact']].filter(([key,, href]) => key && has(key) && href);
  const initials = c.name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join('');
  return <article>
  <header><a href={has('website') ? '/' : undefined} data-event={has('website') ? 'website' : undefined} aria-label={site.name}><Mark height={34} /><span>Softro<small>Code Labs</small></span></a>
   <Actions slug={slug} url={site.url + '/card/' + slug} share={has('share')} /></header>
  <div className="dc-hero">
   <div className="dc-photo">{c.photo ? <img src={c.photo} width="112" height="112" alt="" /> : initials}</div>
   <h1>{c.name}</h1><p>{c.designation}</p>
   {c.bio && <p className="dc-bio">{c.bio}</p>}
  </div>
  {has('save') && <a className="dc-save" data-event="save" href={'/api/cards/' + slug + '/contact.vcf'}><Download />Save contact</a>}
  <div className="dc-grid">
   {c.phone && <a data-event="phone" href={'tel:' + c.phone}><Phone />Call</a>}
   {c.whatsapp && <a data-event="whatsapp" href={'https://wa.me/' + c.whatsapp.slice(1)}><Chat />WhatsApp</a>}
   {c.email && <a data-event="email" href={'mailto:' + c.email}><Mail />Email</a>}
  </div>
  <div className="dc-list">
   {c.phone && <a data-event="phone" href={'tel:' + c.phone}><Phone />{c.phone === site.phoneIntl ? site.phoneDisplay : c.phone}</a>}
   {c.email && <a data-event="email" href={'mailto:' + c.email}><Mail />{c.email}</a>}
   {has('website') && <a data-event="website" href={site.url}><Globe />{new URL(site.url).hostname}<ArrowUpRight /></a>}
   {has('map') && <a data-event="map" href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address)}><Pin />{address}<ArrowUpRight /></a>}
   {links.map(([key, label, href]) => <a key={key} data-extra="" data-event={key} href={href}>{label}<ArrowUpRight /></a>)}
  </div>
  <footer>{site.legalName} · <a href="/privacy">Privacy</a></footer>
 </article>;
}
