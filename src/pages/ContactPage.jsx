import { useEffect } from 'react'
import Contact from '../components/sections/Contact'
import { pageTitle } from '../lib/site'

export default function ContactPage() {
  useEffect(() => {
    document.title = pageTitle('Contact')
  }, [])

  return <Contact standalone />
}
