import { Mark } from '@/components/Logo';
import { ArrowUpRight } from '@/components/icons';

export function CardStatus({ retry }: { retry?: () => void }) {
  return <article className="dc-status" aria-labelledby="status-title">
    <div className="dc-art">
      <a href="/" className="dc-brand"><Mark/><span>Softro<small>Code Labs</small></span></a>
      <svg viewBox="0 0 220 140" width="200" aria-hidden="true" fill="none">
        <g transform="rotate(-9 110 70)" strokeWidth="1.5">
          <rect x="39" y="29" width="142" height="90" rx="12" fill="#0c1322" stroke="#ef415a"/>
          <rect x="39" y="23" width="142" height="90" rx="12" fill="#1b283d" stroke="#93a2ba"/>
          <circle cx="76" cy="67" r="21" fill="#283a53"/>
          <circle cx="76" cy="62" r="6" stroke="#c9d5e7"/>
          <path d="M64 78q12-18 24 0" stroke="#c9d5e7"/>
          <path d="M111 57h48M111 68h34M111 79h22" stroke="#93a2ba" strokeWidth="4" strokeLinecap="round"/>
        </g>
        <circle cx="168" cy="99" r="22" fill="#c2132d" stroke="#111827" strokeWidth="4"/>
        <path d={retry ? 'M168 90v11m0 6v1' : 'M161 99h14'} stroke="white" strokeWidth="3" strokeLinecap="round"/>
      </svg>
    </div>
    <div className="dc-message">
      <h1 id="status-title">{retry ? 'Couldn’t load this card' : 'Card unavailable'}</h1>
      <p>{retry ? 'Check your connection and try again. If the problem continues, contact our team.' : 'The link may be incorrect or this card may no longer be active. Our team can help you get in touch.'}</p>
      {retry && <button type="button" className="dc-save" onClick={retry}>Try again</button>}
      <a className={retry ? 'dc-secondary' : 'dc-save'} href="/contact">Contact Softro Code Labs <ArrowUpRight/></a>
      {!retry && <a className="dc-secondary" href="/">Visit our website</a>}
    </div>
  </article>;
}
