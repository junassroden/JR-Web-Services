import { useEffect } from 'react'
import Contact from '../components/sections/Contact'
import CtaBand from '../components/sections/CtaBand'
import Faq from '../components/sections/Faq'
import Hero from '../components/sections/Hero'
import Pricing from '../components/sections/Pricing'
import Process from '../components/sections/Process'
import Services from '../components/sections/Services'
import Statement from '../components/sections/Statement'
import TrustStrip from '../components/sections/TrustStrip'
import Work from '../components/sections/Work'
import { pageTitle } from '../lib/site'

export default function Home() {
  useEffect(() => {
    document.title = pageTitle()
  }, [])

  return (
    <>
      <Hero />
      <TrustStrip />
      <Services />
      <Statement />
      <Pricing />
      <Work />
      <Process />
      <Faq />
      <CtaBand />
      <Contact />
    </>
  )
}
