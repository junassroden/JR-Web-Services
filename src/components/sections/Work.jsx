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

/** Work card: the square Facebook post graphic for the sample, with title and type below. */
export function ProjectCard({ project, delay = 0 }) {
  const type = CATEGORY_LABELS[project.category]?.replace(/s$/, '')
  const cover = project.post_image ?? project.thumbnail ?? project.desktop_image
  return (
    <Reveal as="li" delay={delay}>
      <Link to={`/work/${project.slug}`} className="group block rounded-xl">
        <div className="relative overflow-hidden rounded-xl bg-mist ring-1 ring-ink/10 transition duration-500 ease-out-soft group-hover:shadow-lift">
          <img
            src={cover}
            alt={`${project.title}: sample design post for a ${project.industry.toLowerCase()} ${type?.toLowerCase()}`}
            loading="lazy"
            decoding="async"
            width="900"
            height="900"
            className="aspect-square w-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.02]"
          />
        </div>
        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <h3 className="text-xl transition-colors group-hover:text-royal">{project.title}</h3>
            <p className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-muted">
              {project.is_sample && <span className="tag text-ink">Sample design</span>}
              {type} · {project.industry}
            </p>
          </div>
          <Icon
            name="arrowUpRight"
            className="mt-1 size-5 shrink-0 text-muted transition duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-royal"
          />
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
    <section id="work" aria-labelledby="work-title" className="section-y bg-paper">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="work-title"
            eyebrow="Work"
            index="03"
            title={<>Sample designs for <em className="accent text-royal">local</em> businesses</>}
            intro="Concept designs for made-up businesses, to show the kind of work I can do for you. They are not real client projects."
          />

          <div role="group" aria-label="Filter projects" className="flex shrink-0 flex-wrap gap-1">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                aria-pressed={filter === f.value}
                onClick={() => setFilter(f.value)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition duration-300 ${
                  filter === f.value ? 'bg-ink text-white' : 'text-muted hover:bg-soft hover:text-ink'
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
            <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
              {loading
                ? [0, 1, 2].map((i) => (
                    <li key={i}>
                      <div className="skeleton aspect-square w-full" />
                      <div className="skeleton mt-5 h-6 w-1/2" />
                      <div className="skeleton mt-2 h-4 w-1/3" />
                    </li>
                  ))
                : visible.map((p, i) => <ProjectCard key={`${filter}-${p.id}`} project={p} delay={(i % 3) * 90} />)}
            </ul>
          </>
        )}
      </div>
    </section>
  )
}
