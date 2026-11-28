import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useProjects } from '../../hooks/useApi'
import { CATEGORY_LABELS } from '../../lib/format'
import Icon from '../ui/Icon'
import LoadError from '../ui/LoadError'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'website', label: 'Websites' },
  { value: 'store', label: 'Online Stores' },
  { value: 'system', label: 'Systems' },
]

export function ProjectCard({ project, delay = 0 }) {
  const type = CATEGORY_LABELS[project.category]?.replace(/s$/, '')
  return (
    <Reveal as="li" delay={delay}>
      <Link to={`/work/${project.slug}`} className="group block rounded-2xl">
        <div className="relative overflow-hidden rounded-2xl bg-mist ring-1 ring-line/80 transition duration-700 ease-out-soft group-hover:-translate-y-1 group-hover:shadow-lift">
          <img
            src={project.thumbnail ?? project.desktop_image}
            alt={`${project.title} sample design, desktop view`}
            loading="lazy"
            decoding="async"
            width="720"
            height="450"
            className="aspect-[16/10] w-full object-cover object-top transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.03]"
          />
          {project.is_sample && (
            <span className="badge-sample absolute top-4 left-4">
              <Icon name="sparkle" className="size-3.5 text-sun" strokeWidth={2} /> Sample Design
            </span>
          )}
        </div>
        <div className="mt-6 px-1">
          <p className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-mist px-2.5 py-1 text-royal">{project.industry}</span>
            <span className="rounded-full px-2.5 py-1 text-muted ring-1 ring-line">{type}</span>
          </p>
          <h3 className="mt-4 text-2xl transition-colors group-hover:text-royal">{project.title}</h3>
          <p className="mt-2 line-clamp-2 max-w-md text-[0.95rem] text-muted">{project.description}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-royal">
            View design
            <Icon name="arrowRight" className="size-4 transition-transform duration-500 ease-out-soft group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </Reveal>
  )
}

export default function Work() {
  const { data: projects, loading, error, retry } = useProjects()
  const [filter, setFilter] = useState('all')

  const visible = (projects ?? []).filter((p) => filter === 'all' || p.category === filter)

  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-line py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="work-title"
            eyebrow="Sample work"
            title="Sample designs for local businesses"
            intro="These are sample designs I made for made-up businesses, to show the kind of work I can do for you. They are not real client projects."
          />

          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                aria-pressed={filter === f.value}
                onClick={() => setFilter(f.value)}
                className={`rounded-full px-4 py-2 text-sm transition duration-300 ${
                  filter === f.value ? 'bg-deep text-white' : 'bg-white text-muted ring-1 ring-line hover:text-deep hover:ring-deep/30'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {error ? (
          <div className="mt-14">
            <LoadError error={error} onRetry={retry} what="the projects" />
          </div>
        ) : (
          <>
            <p className="sr-only" aria-live="polite">
              {loading ? '' : `Showing ${visible.length} ${visible.length === 1 ? 'project' : 'projects'}`}
            </p>
            <ul className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2">
              {loading
                ? [1, 2, 3, 4].map((i) => (
                    <li key={i}>
                      <div className="skeleton aspect-[16/10] w-full rounded-3xl" />
                      <div className="skeleton mt-5 h-6 w-1/2" />
                      <div className="skeleton mt-2 h-4 w-1/3" />
                    </li>
                  ))
                : visible.map((p, i) => <ProjectCard key={`${filter}-${p.id}`} project={p} delay={(i % 2) * 100} />)}
            </ul>
          </>
        )}
      </div>
    </section>
  )
}
