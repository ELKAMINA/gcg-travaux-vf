import { forwardRef, type AnchorHTMLAttributes } from 'react'
import { Link } from 'react-router'

export type SmartLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

/**
 * Lien du design system : navigation interne sans rechargement pour les chemins
 * qui commencent par « / » (ex. /realisations, /#services), lien classique sinon
 * (#ancre, mailto:, tel:, https://…).
 */
export const SmartLink = forwardRef<HTMLAnchorElement, SmartLinkProps>(function SmartLink(
  { href, ...rest },
  ref,
) {
  if (href.startsWith('/')) return <Link ref={ref} to={href} {...rest} />
  return <a ref={ref} href={href} {...rest} />
})
