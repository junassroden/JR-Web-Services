import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Icon from '../components/ui/Icon'
import LoadError from '../components/ui/LoadError'
import { useProjects } from '../hooks/useApi'
import { api } from '../lib/api'
import { CATEGORY_LABELS } from '../lib/format'
import NotFound from './NotFound'
import { pageTitle } from '../lib/site'

export default function ProjectPage() {
  const { slug } = useParams()
  const [state, setState] = useState({ project: null, loading: true, error: null, notFound: false })
  const [attempt, setAttempt] = useState(0)
  const { data: all } = useProjects()

  useEffect(() => {
    let alive = true
    setState({ project: null, loading: true, error: null, notFound: false })
    api
      .get(`/projects/${encodeURIComponent(slug)}`)
      .then((res) => alive && setState({ project: res.data.data, loading: false, error: null, notFound: false }))
      .catch((err) => {
        if (!alive) return
        if (err.response?.status === 404) setState({ project: null, loading: false, error: null, notFound: true })
        else setState({ project: null, loading: false, error: err, notFound: false })
      })
    return () => {
      alive = false
    }
  }, [slug, attempt])

  const { project, loading, error, notFound } = state

  useEffect(() => {
    if (project) document.title = pageTitle(`${project.title} (Sample Design)`)
  }, [project])

  if (notFound) return <NotFound />

  const index = all?.findIndex((p) => p.slug === slug) ?? -1
  const next = index >= 0 && all.length > 1 ? all[(index + 1) % all.length] : null

  return (
    <article className="pt-[4.5rem]">
      <div className="border-b border-line bg-soft">
        <div className="container-x pt-10 pb-14 sm:pt-14">
          <Link to="/#work" className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink">
            <Icon name="arrowLeft" className="size-4" /> Back to all work
          </Link>

          {error ? (
            <div className="mt-10">
              <LoadError error={error} onRetry={() => setAttempt((n) => n + 1)} what="this project" />
            </div>
          ) : loading ? (
            <div className="mt-10 space-y-4">
              <div className="skeleton h-12 w-2/3 max-w-lg" />
              <div className="skeleton h-5 w-full max-w-2xl" />
              <div className="skeleton h-5 w-4/5 max-w-xl" />
            </div>
          ) : (
            <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
              <div className="animate-fade-up">
                <p className="badge-sample">
                  <Icon name="sparkle" className="size-3.5 text-sun" strokeWidth={2} /> Sample Design
                </p>
                <h1 className="mt-5 text-[2.5rem] sm:text-6xl">{project.title}</h1>
                <p className="mt-5 max-w-xl text-[1.075rem] text-muted">{project.description}</p>
              </div>
              <dl className="animate-fade-up grid grid-cols-2 gap-6 border-t border-line pt-6 text-sm lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <div>
                  <dt className="text-muted">Industry</dt>
                  <dd className="mt-1 font-medium text-ink">{project.industry}</dd>
                </div>
                <div>
                  <dt className="text-muted">Type</dt>
                  <dd className="mt-1 font-medium text-ink">{CATEGORY_LABELS[project.category]?.replace(/s$/, '')}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-muted">Built with</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {project.tech_stack.map((t) => (
                      <span key={t} className="rounded-full bg-white px-3 py-1 text-xs text-ink ring-1 ring-line">
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </div>
      </div>

      {project && (
        <div className="container-x pb-24">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-start">
            <figure className="animate-fade-up">
              <div className="overflow-hidden rounded-2xl bg-ink p-1.5 shadow-device sm:p-2">
                <div className="flex items-center gap-1.5 px-3 py-2" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-white/25" />
                  <span className="size-2.5 rounded-full bg-white/25" />
                  <span className="size-2.5 rounded-full bg-white/25" />
                </div>
                <img
                  src={project.desktop_image}
                  alt={`${project.title} sample design, desktop view`}
                  width="1440"
                  height="900"
                  decoding="async"
                  className="w-full rounded-xl"
                />
              </div>
              <figcaption className="mt-3 text-sm text-muted">Desktop view</figcaption>
            </figure>

            {project.mobile_image && (
              <figure className="animate-fade-up mx-auto w-full max-w-[18rem] lg:w-[17rem]" style={{ animationDelay: '120ms' }}>
                <div className="rounded-[2rem] bg-ink p-2 shadow-device">
                  <img
                    src={project.mobile_image}
                    alt={`${project.title} sample design, mobile view`}
                    width="500"
                    height="1083"
                    loading="lazy"
                    decoding="async"
                    className="w-full rounded-[1.5rem]"
                  />
                </div>
                <figcaption className="mt-3 text-center text-sm text-muted">Mobile view</figcaption>
              </figure>
            )}
          </div>

          {project.post_image && (
            <figure className="mt-16 grid gap-8 rounded-2xl border border-line bg-soft p-6 sm:p-8 md:grid-cols-[minmax(0,22rem)_1fr] md:items-center md:gap-12">
              <img
                src={project.post_image}
                alt={`${project.title} sample design post graphic`}
                width="900"
                height="900"
                loading="lazy"
                decoding="async"
                className="w-full rounded-xl ring-1 ring-ink/10"
              />
              <figcaption>
                <p className="text-sm text-muted">Facebook post</p>
                <p className="mt-2 text-2xl font-semibold tracking-tight text-ink">How this sample was shared</p>
                <p className="mt-3 max-w-md text-muted">
                  Each sample design also gets a post graphic, like the ones on the JR Web Services Facebook page.
                </p>
              </figcaption>
            </figure>
          )}

          <aside className="mt-16 flex flex-col gap-3 rounded-2xl border border-line bg-white p-6 text-sm text-muted sm:flex-row sm:items-center sm:gap-5">
            <Icon name="sparkle" className="size-5 shrink-0 text-royal" />
            <p>
              <strong className="font-medium text-ink">This is a sample design.</strong> {project.title} is a made-up business. I
              created this concept to show what I can build. It is not a real client project.
            </p>
          </aside>

          <div className="mt-16 flex flex-col items-start justify-between gap-8 rounded-2xl bg-ink p-8 text-white sm:p-12 md:flex-row md:items-center">
            <div>
              <h2 className="text-3xl text-white sm:text-4xl">Want something like this?</h2>
              <p className="mt-3 text-white/70">Tell me about your business and get a free quote.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/#contact" className="btn-accent">
                Get a Quote <Icon name="arrowRight" className="size-4" />
              </Link>
              {next && (
                <Link
                  to={`/work/${next.slug}`}
                  className="btn-light"
                >
                  Next: {next.title}
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </article>
  )
}
