import { ToolError } from '../../shared/errors'

export interface VCardAddress {
  street?: string
  city?: string
  region?: string
  postalCode?: string
  country?: string
}

/** What a QR code can carry. Each type becomes the text phones know how to open. */
export type QrPayload =
  | { type: 'text'; text: string }
  | { type: 'url'; url: string }
  | { type: 'wifi'; ssid: string; password?: string; security?: 'WPA' | 'WEP' | 'nopass'; hidden?: boolean }
  | {
      type: 'vcard'
      firstName?: string
      lastName?: string
      organization?: string
      title?: string
      phone?: string
      email?: string
      website?: string
      address?: VCardAddress
      note?: string
    }
  | { type: 'email'; to: string; subject?: string; body?: string }
  | { type: 'sms'; phone: string; message?: string }
  | { type: 'phone'; phone: string }
  | { type: 'geo'; latitude: number; longitude: number }

/** Backslash-escapes the characters the Wi-Fi QR format treats as separators. */
const escapeWifi = (value: string) => value.replace(/([;,:"])/g, '\\$1')

/** vCard 3.0 text escaping. */
const escapeVCard = (value: string) => value.replace(/([\\,;])/g, '\\$1').replace(/\r?\n/g, '\\n')

const needs = (value: string | undefined, message: string, code: string): string => {
  if (!value || value.trim() === '') throw new ToolError(message, code)
  return value.trim()
}

/** Adds `https://` when the address has no scheme, so phones open it as a link. */
export function normalizeUrl(input: string): string {
  const text = needs(input, 'Enter a web address.', 'qr-url-empty')
  const withScheme =
    /^[a-z][a-z0-9+.-]*:/i.test(text) && !/^[^/]+:\d+(\/|$)/.test(text) ? text : `https://${text}`
  try {
    return new URL(withScheme).href
  } catch (cause) {
    throw new ToolError(
      'This does not look like a web address. Try something like example.com/page.',
      'qr-url-invalid',
      { cause },
    )
  }
}

/** Builds the exact text to put inside the QR code. */
export function buildQrPayload(payload: QrPayload): string {
  switch (payload.type) {
    case 'text':
      return needs(payload.text, 'Type the text to put in the QR code.', 'qr-text-empty')
    case 'url':
      return normalizeUrl(payload.url)
    case 'wifi': {
      const security = payload.security ?? (payload.password ? 'WPA' : 'nopass')
      const ssid = needs(payload.ssid, 'Enter the Wi-Fi network name.', 'qr-wifi-ssid')
      if (security !== 'nopass' && !payload.password)
        throw new ToolError('Enter the Wi-Fi password, or choose "No password".', 'qr-wifi-password')
      const password = security === 'nopass' ? '' : `P:${escapeWifi(payload.password!)};`
      return `WIFI:T:${security};S:${escapeWifi(ssid)};${password}${payload.hidden ? 'H:true;' : ''};`
    }
    case 'vcard': {
      const {
        firstName = '',
        lastName = '',
        organization,
        title,
        phone,
        email,
        website,
        address,
        note,
      } = payload
      if (!firstName && !lastName && !organization)
        throw new ToolError('Enter at least a name or an organization.', 'qr-vcard-empty')
      const lines = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `N:${escapeVCard(lastName)};${escapeVCard(firstName)};;;`,
        `FN:${escapeVCard(`${firstName} ${lastName}`.trim() || organization!)}`,
      ]
      if (organization) lines.push(`ORG:${escapeVCard(organization)}`)
      if (title) lines.push(`TITLE:${escapeVCard(title)}`)
      if (phone) lines.push(`TEL;TYPE=CELL:${escapeVCard(phone)}`)
      if (email) lines.push(`EMAIL:${escapeVCard(email)}`)
      if (website) lines.push(`URL:${escapeVCard(website)}`)
      if (address && Object.values(address).some(Boolean)) {
        const { street = '', city = '', region = '', postalCode = '', country = '' } = address
        lines.push(
          `ADR;TYPE=WORK:;;${[street, city, region, postalCode, country].map(escapeVCard).join(';')}`,
        )
      }
      if (note) lines.push(`NOTE:${escapeVCard(note)}`)
      lines.push('END:VCARD')
      return lines.join('\n')
    }
    case 'email': {
      const to = needs(payload.to, 'Enter the email address.', 'qr-email-empty')
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to))
        throw new ToolError('This email address does not look right.', 'qr-email-invalid')
      const query = [
        payload.subject ? `subject=${encodeURIComponent(payload.subject)}` : '',
        payload.body ? `body=${encodeURIComponent(payload.body)}` : '',
      ].filter(Boolean)
      return `mailto:${to}${query.length ? `?${query.join('&')}` : ''}`
    }
    case 'sms':
      return `SMSTO:${needs(payload.phone, 'Enter the phone number.', 'qr-phone-empty').replace(/[^\d+]/g, '')}:${payload.message ?? ''}`
    case 'phone':
      return `tel:${needs(payload.phone, 'Enter the phone number.', 'qr-phone-empty').replace(/[^\d+]/g, '')}`
    case 'geo': {
      const { latitude, longitude } = payload
      if (!(latitude >= -90 && latitude <= 90 && longitude >= -180 && longitude <= 180)) {
        throw new ToolError('Latitude must be from -90 to 90 and longitude from -180 to 180.', 'qr-geo')
      }
      return `geo:${latitude},${longitude}`
    }
  }
}
