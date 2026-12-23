import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Cqsafe } from '@/components/cqsafe'
import { Services } from '@/components/services'
import { Approach } from '@/components/approach'
import { Clients } from '@/components/clients'
import { CtaBand } from '@/components/cta-band'
import { WhyContact } from '@/components/why-contact'
import { SiteFooter } from '@/components/site-footer'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Cqsafe />
        <Services />
        <Approach />
        <Clients />
        <CtaBand />
        <WhyContact />
      </main>
      <SiteFooter />
    </>
  )
}
