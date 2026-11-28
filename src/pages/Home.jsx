import { useEffect } from 'react'
import Contact from '../components/sections/Contact'
import Facts from '../components/sections/Facts'
import Faq from '../components/sections/Faq'
import Hero from '../components/sections/Hero'
import Industries from '../components/sections/Industries'
import Pricing from '../components/sections/Pricing'
import Process from '../components/sections/Process'
import Services from '../components/sections/Services'
import Systems from '../components/sections/Systems'
import WhyMe from '../components/sections/WhyMe'
import Work from '../components/sections/Work'

export default function Home() {
  useEffect(() => {
    document.title = 'JR Web Services · Websites that make your business look its best'
  }, [])

  return (
    <>
      <Hero />
      <Facts />
      <Services />
      <Work />
      <Pricing />
      <Systems />
      <Industries />
      <Process />
      <WhyMe />
      <Faq />
      <Contact />
    </>
  )
}
