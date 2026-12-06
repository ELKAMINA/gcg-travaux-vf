import { contact } from '../data/content'

/**
 * Envoi des demandes de devis par e-mail, sans serveur, via FormSubmit (https://formsubmit.co).
 *
 * Première mise en service : à la toute première demande, FormSubmit envoie un e-mail
 * « Activate Form » à `contact.email`. Il faut cliquer sur le lien une seule fois ;
 * ensuite chaque demande arrive directement dans la boîte mail.
 * Astuce : FormSubmit fournit alors un identifiant aléatoire à utiliser à la place
 * de l'adresse e-mail dans l'URL, pour ne pas l'exposer dans le code du site.
 */
export const contactEndpoint = `https://formsubmit.co/ajax/${contact.email}`

export type ContactRequest = {
  clientType: 'Entreprise' | 'Particulier'
  name: string
  company: string
  email: string
  phone: string
  service: string
  message: string
  /** Piège à robots : doit rester vide */
  honey: string
}

export async function sendContactRequest(data: ContactRequest): Promise<void> {
  const res = await fetch(contactEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      _subject: `Demande de devis — ${data.name}${data.company ? ` (${data.company})` : ''}`,
      _template: 'table',
      _captcha: 'false',
      _honey: data.honey,
      'Vous êtes': data.clientType,
      Nom: data.name,
      Société: data.company || '—',
      email: data.email,
      Téléphone: data.phone,
      'Service concerné': data.service,
      Message: data.message,
    }),
  })
  const body = (await res.json().catch(() => ({}))) as { success?: string | boolean }
  if (!res.ok || String(body.success) !== 'true') {
    throw new Error('Envoi impossible')
  }
}
