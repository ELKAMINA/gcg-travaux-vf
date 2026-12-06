import { Droplets, Smartphone, SprayCan, Wrench } from 'lucide-react'
import type { ReactNode } from 'react'
import { ServiceCard } from '../components/cards/ServiceCard'
import { Badge } from '../components/ui/Badge'
import { Container } from '../components/ui/Container'
import { SectionHeader } from '../components/ui/SectionHeader'
import type { Service, ServiceIcon } from '../data/content'

const serviceIcons: Record<ServiceIcon, ReactNode> = {
  wrench: <Wrench />,
  cleaning: <SprayCan />,
  plumbing: <Droplets />,
  phone: <Smartphone />,
}

export type ServicesProps = {
  eyebrow: string
  title: string
  badge: string
  text: string
  services: Service[]
}

export function Services({ eyebrow, title, badge, text, services }: ServicesProps) {
  return (
    <section id="services" aria-labelledby="services-title" className="py-12 sm:py-16 md:py-24">
      <Container>
        <SectionHeader
          id="services-title"
          eyebrow={eyebrow}
          title={title}
          aside={
            <Badge pulse className="px-4 py-1.5">
              {badge}
            </Badge>
          }
        />
        <p className="mx-auto mb-10 max-w-[700px] text-center text-base font-light text-body sm:text-lg md:mb-16 md:text-[22px] md:leading-relaxed">
          {text}
        </p>
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {services.map((s) => (
            <ServiceCard
              key={s.key}
              title={s.title}
              description={s.description}
              image={s.image}
              icon={serviceIcons[s.icon]}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
