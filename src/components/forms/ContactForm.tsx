import { useRef, useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { cn } from '../../lib/cn'
import { sendContactRequest, type ContactRequest } from '../../lib/contact'
import { Button } from '../ui/Button'
import { Field, Input, Select, Textarea } from './Field'
import { fieldA11y } from './fieldStyles'

export type ContactFormProps = {
  /** Liste du menu « Service concerné » */
  services: string[]
  /** Envoi de la demande (par défaut : e-mail via FormSubmit). Remplaçable pour Storybook ou les tests. */
  onSubmitRequest?: (data: ContactRequest) => Promise<void>
  className?: string
}

type Errors = Partial<Record<keyof ContactRequest | 'consent', string>>
type Status = 'idle' | 'sending' | 'success' | 'error'

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const phoneRe = /^\+?[\d\s.()-]{10,}$/

function validate(d: ContactRequest, consent: boolean): Errors {
  const e: Errors = {}
  if (d.name.trim().length < 2) e.name = 'Indiquez votre nom.'
  if (d.clientType === 'Entreprise' && !d.company.trim())
    e.company = 'Indiquez le nom de la société.'
  if (!emailRe.test(d.email.trim()))
    e.email = 'Indiquez une adresse e-mail valide (ex. : nom@domaine.fr).'
  if (!phoneRe.test(d.phone.trim()))
    e.phone = 'Indiquez un numéro de téléphone valide (10 chiffres).'
  if (!d.service) e.service = 'Choisissez le service concerné.'
  if (d.message.trim().length < 10)
    e.message = 'Décrivez votre besoin en quelques mots (10 caractères minimum).'
  if (!consent) e.consent = 'Votre accord est nécessaire pour que nous puissions vous recontacter.'
  return e
}

const empty: ContactRequest = {
  clientType: 'Entreprise',
  name: '',
  company: '',
  email: '',
  phone: '',
  service: '',
  message: '',
  honey: '',
}

/** Formulaire de demande de devis : validation en français, états d'envoi, succès et erreur. */
export function ContactForm({
  services,
  onSubmitRequest = sendContactRequest,
  className,
}: ContactFormProps) {
  const [data, setData] = useState<ContactRequest>(empty)
  const [consent, setConsent] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLDivElement>(null)

  const set = <K extends keyof ContactRequest>(key: K, value: ContactRequest[K]) => {
    setData((d) => ({ ...d, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    const found = validate(data, consent)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#contact-${first}`)?.focus()
      return
    }
    setStatus('sending')
    try {
      await onSubmitRequest({ ...data, name: data.name.trim(), email: data.email.trim() })
      setStatus('success')
      setData(empty)
      setConsent(false)
      requestAnimationFrame(() => successRef.current?.focus())
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className={cn(
          'flex flex-col items-center rounded-card bg-white p-8 text-center shadow-card ring-1 ring-line outline-none sm:p-12',
          className,
        )}
      >
        <CheckCircle2 aria-hidden className="size-14 text-brand-500" />
        <h2 className="mt-4 text-2xl font-extrabold text-body">
          Merci, votre demande est envoyée !
        </h2>
        <p className="mt-2 max-w-md text-body/80">
          Nous l’étudions et revenons vers vous très rapidement par téléphone ou par e-mail.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setStatus('idle')}>
          Envoyer une autre demande
        </Button>
      </div>
    )
  }

  const a11y = (key: keyof Errors, hint?: string) => fieldA11y(`contact-${key}`, errors[key], hint)

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      aria-label="Demande de devis"
      className={cn('rounded-card bg-white p-5 shadow-card ring-1 ring-line sm:p-8', className)}
    >
      <fieldset className="mb-6">
        <legend className="mb-2 text-sm font-semibold text-body">Vous êtes</legend>
        <div className="grid grid-cols-2 gap-1 rounded-full bg-surface p-1 ring-1 ring-line">
          {(['Entreprise', 'Particulier'] as const).map((type) => (
            <label
              key={type}
              className={cn(
                'cursor-pointer rounded-full py-2.5 text-center text-sm font-bold transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-brand-300/60',
                data.clientType === type
                  ? 'bg-brand-500 text-white shadow-brand'
                  : 'text-body hover:bg-white',
              )}
            >
              <input
                type="radio"
                name="clientType"
                value={type}
                checked={data.clientType === type}
                onChange={() => set('clientType', type)}
                className="sr-only"
              />
              {type === 'Entreprise' ? 'Une entreprise' : 'Un particulier'}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contact-name" label="Nom et prénom" required error={errors.name}>
          <Input
            {...a11y('name')}
            autoComplete="name"
            value={data.name}
            onChange={(e) => set('name', e.target.value)}
          />
        </Field>
        {data.clientType === 'Entreprise' ? (
          <Field id="contact-company" label="Société" required error={errors.company}>
            <Input
              {...a11y('company')}
              autoComplete="organization"
              value={data.company}
              onChange={(e) => set('company', e.target.value)}
            />
          </Field>
        ) : (
          <div className="hidden sm:block" />
        )}
        <Field id="contact-email" label="E-mail" required error={errors.email}>
          <Input
            {...a11y('email')}
            type="email"
            inputMode="email"
            autoComplete="email"
            value={data.email}
            onChange={(e) => set('email', e.target.value)}
          />
        </Field>
        <Field id="contact-phone" label="Téléphone" required error={errors.phone}>
          <Input
            {...a11y('phone')}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={data.phone}
            onChange={(e) => set('phone', e.target.value)}
          />
        </Field>
        <Field
          id="contact-service"
          label="Service concerné"
          required
          error={errors.service}
          className="sm:col-span-2"
        >
          <Select
            {...a11y('service')}
            value={data.service}
            onChange={(e) => set('service', e.target.value)}
          >
            <option value="" disabled>
              Choisissez un service
            </option>
            {services.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </Select>
        </Field>
        <Field
          id="contact-message"
          label="Votre besoin"
          required
          hint="Type de locaux, surface, urgence, disponibilités…"
          error={errors.message}
          className="sm:col-span-2"
        >
          <Textarea
            {...a11y('message', 'hint')}
            value={data.message}
            onChange={(e) => set('message', e.target.value)}
          />
        </Field>
      </div>

      {/* Piège à robots, invisible pour les visiteurs */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Ne pas remplir
          <input
            tabIndex={-1}
            autoComplete="off"
            value={data.honey}
            onChange={(e) => set('honey', e.target.value)}
          />
        </label>
      </div>

      <div className="mt-6">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-body/85">
          <input
            id="contact-consent"
            type="checkbox"
            checked={consent}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? 'contact-consent-error' : undefined}
            onChange={(e) => {
              setConsent(e.target.checked)
              if (errors.consent) setErrors((x) => ({ ...x, consent: undefined }))
            }}
            className="mt-0.5 size-5 shrink-0 cursor-pointer accent-brand-500"
          />
          <span>
            J’accepte que mes informations soient utilisées pour répondre à ma demande. Elles ne
            sont ni revendues ni utilisées à d’autres fins.
          </span>
        </label>
        {errors.consent && (
          <p
            id="contact-consent-error"
            role="alert"
            className="mt-1.5 text-sm font-medium text-red-700"
          >
            {errors.consent}
          </p>
        )}
      </div>

      {status === 'error' && (
        <p
          role="alert"
          className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800 ring-1 ring-red-200"
        >
          L’envoi n’a pas abouti. Vérifiez votre connexion et réessayez, ou contactez-nous
          directement par téléphone ou par e-mail.
        </p>
      )}

      <div className="mt-6 flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-body/70">* Champs obligatoires</p>
        <Button
          type="submit"
          size="lg"
          disabled={status === 'sending'}
          icon={status === 'sending' ? <Loader2 className="animate-spin" /> : <Send />}
        >
          {status === 'sending' ? 'Envoi en cours…' : 'Envoyer ma demande'}
        </Button>
      </div>
    </form>
  )
}
