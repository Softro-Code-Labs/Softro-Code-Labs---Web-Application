export const validSlug = (s: string) => s.length >= 2 && s.length <= 48 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
export const events = ['view', 'save', 'phone', 'whatsapp', 'email', 'linkedin', 'instagram', 'facebook', 'website', 'map', 'share', 'work', 'services', 'quote', 'meeting'];
export function sourceOf(value: string | null) {
  return value === null ? 'direct' : ['print', 'smart-qr', 'nfc'].includes(value) ? value : 'unknown';
}
function safeLink(value: unknown, domain?: string) {
  if (typeof value !== 'string' || value.length > 400) return;
  try {
    const link = new URL(value);
    if (link.protocol === 'https:' && !link.username && !link.password && !link.port && (!domain || link.hostname === domain || link.hostname.endsWith('.' + domain))) return link.href;
  } catch {
    return;
  }
}
export function publicCard(data: Record<string, unknown>) {
  const line = (k: string, max: number) => {
    const s = data[k];
    return typeof s === 'string' && s.length <= max && !/[\p{Cc}]/u.test(s) ? s : '';
  };
  const name = line('name', 90),
    designation = line('designation', 90);
  if (!name || !designation || !Array.isArray(data.enabled)) throw Error('Invalid card');
  const enabled = data.enabled.filter((x): x is string => typeof x === 'string' && events.includes(x));
  const field = (k: string) => enabled.includes(k) ? line(k, 180) : '';
  const phone = (k: string) => /^\+[1-9]\d{7,14}$/.test(field(k)) ? field(k) : '';
  const url = (k: string, domain?: string) => enabled.includes(k) ? safeLink(data[k], domain) : undefined;
  const photo = line('photo', 400000);
  return {
    name,
    designation,
    companyName: line('companyName', 160),
    office: enabled.includes('map') ? line('office', 160) : '',
    website: url('website'),
    bio: line('bio', 240),
    enabled,
    photo: /^data:image\/webp;base64,[A-Za-z0-9+/]+=*$/.test(photo) ? photo : undefined,
    phone: phone('phone'),
    whatsapp: phone('whatsapp'),
    email: /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(field('email')) ? field('email') : '',
    linkedin: url('linkedin', 'linkedin.com'),
    facebook: url('facebook', 'facebook.com'),
    instagram: url('instagram', 'instagram.com'),
    meeting: url('meeting'),
  };
}
export type Card = ReturnType<typeof publicCard>;
const escape = (s: string) => s.replace(/\\/g, '\\\\').replace(/\r\n|\r|\n/g, '\\n').replace(/[,;]/g, '\\$&');
function fold(s: string) {
  let line = '',
    out = '';
  for (const c of s) {
    if (Buffer.byteLength(line + c) > 75) {
      out += line + '\r\n';
      line = ' ';
    }
    line += c;
  }
  return out + line;
}
export function contact(c: Card, site: {
  name: string;
  url: string;
  address: {
    street: string;
    town: string;
    country: string;
  };
}) {
  const {
    street,
    town,
    country
  } = site.address;
  const parts = c.name.trim().split(/\s+/);
  const family = parts.length > 1 ? parts.splice(parts.at(-2)?.toLowerCase() === 'de' ? -2 : -1).join(' ') : '';
  return ['BEGIN:VCARD', 'VERSION:3.0', 'FN:' + escape(c.name), 'N:' + escape(family) + ';' + escape(parts.join(' ')) + ';;;', 'ORG:' + escape(c.companyName || site.name), 'TITLE:' + escape(c.designation), c.phone && 'TEL;TYPE=WORK,VOICE:' + c.phone, c.email && 'EMAIL;TYPE=INTERNET,WORK:' + escape(c.email), c.enabled.includes('website') && 'URL:' + (c.website || site.url), c.enabled.includes('map') && 'ADR;TYPE=WORK:;;' + (c.office ? escape(c.office) + ';;;;' : escape(street) + ';' + escape(town) + ';;;' + escape(country === 'LK' ? 'Sri Lanka' : country)), 'END:VCARD'].filter((x): x is string => !!x).map(fold).join('\r\n') + '\r\n';
}
