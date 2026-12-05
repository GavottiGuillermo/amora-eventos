import type { Contact } from '../content/types';

type ContactLink = { kind: 'whatsapp' | 'instagram'; href: string; label: string };

export function contactLinks(contact: Contact): ContactLink[] {
  const links: ContactLink[] = [];

  if (contact.whatsapp) {
    const normalized = contact.whatsapp.replace(/[\s()-]/g, '');
    if (/^\+?\d{8,15}$/.test(normalized)) {
      const number = normalized.replace('+', '');
      const message = contact.message ? `?text=${encodeURIComponent(contact.message)}` : '';
      links.push({ kind: 'whatsapp', href: `https://wa.me/${number}${message}`, label: 'Escribinos por WhatsApp' });
    }
  }

  if (contact.instagram) {
    try {
      const url = new URL(contact.instagram);
      if (url.protocol === 'https:' && ['instagram.com', 'www.instagram.com'].includes(url.hostname)) {
        links.push({ kind: 'instagram', href: url.toString(), label: 'Escribinos por Instagram' });
      }
    } catch {
      // Una URL incompleta no genera un enlace roto.
    }
  }

  return links.sort((a, b) => Number(b.kind === contact.primary) - Number(a.kind === contact.primary));
}
