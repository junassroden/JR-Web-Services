import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/ui/Icon'
import { pageTitle } from '../lib/site'

export default function NotFound() {
  useEffect(() => {
    document.title = pageTitle('Page not found')
  }, [])

  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden pt-[4.5rem]">
      
      <div className="container-x py-24 text-center">
        <p className="text-[7rem] leading-none font-semibold tracking-tighter text-ink/[0.07] sm:text-[10rem]" aria-hidden="true">
          404
        </p>
        <h1 className="-mt-8 text-4xl sm:-mt-12 sm:text-5xl">This page doesn't exist</h1>
        <p className="mx-auto mt-5 max-w-md text-muted">
          The link may be broken, or the page may have moved. Let's get you back on track.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary">
            <Icon name="arrowLeft" className="size-4" /> Back to home
          </Link>
          <Link to="/#contact" className="btn-ghost">
            Contact me
          </Link>
        </div>
      </div>
    </section>
  )
}
