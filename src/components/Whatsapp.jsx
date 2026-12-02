import { config } from '../config.js';

export default function Whatsapp({ t }) {
  const externo = Boolean(config.whatsapp);
  return (
    <aside aria-label="WhatsApp">
      <a
        className="whatsapp"
        href={externo ? `https://wa.me/${config.whatsapp}` : '#contacto'}
        {...(externo && { target: '_blank', rel: 'noreferrer' })}
        aria-label={t.whatsapp}
      >
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 21l1.7-5A9 9 0 1 1 8 19.3L3 21Z" />
          <path d="M9 8.5c0 4 3 6.8 6.5 7l1-1.8-2.3-1.1-1 1c-1.3-.6-2.3-1.6-2.8-2.8l1-1L10.3 7.5 9 8.5Z" />
        </svg>
      </a>
    </aside>
  );
}
