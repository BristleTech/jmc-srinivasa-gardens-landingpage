import { cacheLife } from 'next/cache'
import { SiteProvider } from '@/components/site/SiteProvider'
import { Header } from '@/components/sections/Header'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Highlights } from '@/components/sections/Highlights'
import { Plots } from '@/components/sections/Plots'
import { Amenities } from '@/components/sections/Amenities'
import { Location } from '@/components/sections/Location'
import { Gallery } from '@/components/sections/Gallery'
import { WhyUs } from '@/components/sections/WhyUs'
import { Contact } from '@/components/sections/Contact'
import { Footer } from '@/components/sections/Footer'
import { FloatingActions } from '@/components/sections/FloatingActions'

async function getCurrentYear() {
  'use cache'
  cacheLife('max')
  return new Date().getFullYear()
}

export default async function Home() {
  const year = await getCurrentYear()
  return (
    <SiteProvider>
      <a href="#main" className="sr-only z-[70] rounded bg-white p-3 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Highlights />
        <Plots />
        <Amenities />
        <Location />
        <Gallery />
        <WhyUs />
        <Contact />
      </main>
      <Footer year={year} />
      <FloatingActions />
    </SiteProvider>
  )
}
