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
    title = card.name + ' | ' + (card.companyName || site.name);
  return {
    title,
    alternates: {
      canonical: url
    },
    openGraph: {
      title,
      url,
      description: card.designation + ' at ' + (card.companyName || site.name),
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
  const company = c.companyName || site.name;
  const website = c.website || site.url;
  const address = c.office || site.address.street + ', ' + site.address.town + ', Sri Lanka';
  const links = [['linkedin', 'Connect on LinkedIn', c.linkedin], ['instagram', 'Instagram', c.instagram], ['facebook', 'Facebook', c.facebook], ['meeting', 'Schedule a meeting', c.meeting], ['services', 'Our services', '/services'], ['work', 'View our work', '/work'], ['quote', 'Request a quotation', '/contact']].filter(([key,, href]) => key && has(key) && href);
  const initials = c.name.split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join('');
  const details = c.phone || c.email || has("website") || has("map");
  return <article className="dc-profile">
  <section className="dc-identity">
  <header><a className="dc-brand" href={has('website') ? website : undefined} data-event={has('website') ? 'website' : undefined} aria-label={company}><Mark height={34} /><span>{company === 'Softro Code Labs' ? <>Softro<small>Code Labs</small></> : company}</span></a>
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
  </section>
  {(details || links.length > 0) && <section className="dc-info">
  {details && <div className="dc-list"><h2>Contact details</h2>
   {c.phone && <a data-event="phone" href={'tel:' + c.phone}><Phone /><span><small>Phone</small>{c.phone.replace(/^\+94(\d{2})(\d{3})(\d{4})$/, '+94 $1 $2 $3')}</span></a>}
   {c.email && <a data-event="email" href={'mailto:' + c.email}><Mail /><span><small>Email</small>{c.email}</span></a>}
   {has('website') && <a data-event="website" href={website}><Globe /><span><small>Website</small>{new URL(website).hostname}</span><ArrowUpRight /></a>}
   {has('map') && <a data-event="map" href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address)}><Pin /><span><small>Office</small>{address}</span><ArrowUpRight /></a>}
  </div>}
  {links.length > 0 && <div className="dc-links"><h2>More links</h2>
   {links.map(([key, label, href]) => <a key={key} data-extra="" data-event={key} href={href}>{label}<ArrowUpRight /></a>)}
  </div>}
  </section>}
  <footer>{c.companyName || site.legalName} · <a href="/privacy">Privacy</a></footer>
 </article>;
}
