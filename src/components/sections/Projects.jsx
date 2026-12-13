import { useState } from 'react'
import Reveal from '../common/Reveal'
import { ExternalLinkIcon, ShieldIcon } from '../common/icons'
import {
  CERTIFICATIONS,
  LEARNING_PLATFORMS,
  PROJECT_CATEGORIES,
  PROJECTS,
} from '../../data/projects'

function ProjectCard({ title, context, description, tags, links = [] }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
      <p className="mt-1 text-xs font-medium uppercase tracking-wide text-blue-600 dark:text-blue-400">
        {context}
      </p>
      <p className="mt-3 flex-1 text-sm text-slate-600 dark:text-slate-300">{description}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            {tag}
          </li>
        ))}
      </ul>
      {links.length > 0 && (
        <div className="mt-4 flex gap-4">
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
            >
              {label}
              <span className="sr-only"> de {title} (nouvel onglet)</span>
              <ExternalLinkIcon className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      )}
    </article>
  )
}

function Certifications() {
  return (
    <div className="mt-20">
      <Reveal>
        <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Certifications</h3>
      </Reveal>

      {CERTIFICATIONS.length > 0 ? (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {CERTIFICATIONS.map(({ title, issuer, date, href }, index) => (
            <Reveal as="li" key={title} delay={index * 100}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <ShieldIcon className="mt-0.5 h-5 w-5 shrink-0 text-blue-600 dark:text-blue-400" />
                <span>
                  <span className="block font-semibold text-slate-900 dark:text-white">{title}</span>
                  <span className="text-sm text-slate-500 dark:text-slate-400">
                    {issuer}
                    {date && ` · ${date}`}
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </ul>
      ) : (
        <Reveal delay={100}>
          <div className="mt-6 flex items-start gap-4 rounded-2xl border border-dashed border-slate-300 p-6 dark:border-slate-700">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <ShieldIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">
                Parcours cybersécurité en démarrage
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Je me forme en pratique sur {LEARNING_PLATFORMS.join(' et ')} et je prépare mes
                premières certifications. Elles apparaîtront ici.
              </p>
            </div>
          </div>
        </Reveal>
      )}
    </div>
  )
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all')

  const visibleProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory)

  return (
    <section id="projects" className="mx-auto max-w-5xl px-4 py-24 sm:px-6">
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-widest text-blue-600 dark:text-blue-400">
          Réalisations
        </p>
      </Reveal>
      <Reveal delay={100}>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Projets &amp; certifications
        </h2>
      </Reveal>

      <Reveal delay={150}>
        <div role="group" aria-label="Filtrer les projets" className="mt-8 flex flex-wrap gap-2">
          {PROJECT_CATEGORIES.map(({ id, label }) => {
            const isActive = id === activeCategory
            return (
              <button
                key={id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(id)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white dark:bg-blue-500'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {label}
              </button>
            )
          })}
        </div>
      </Reveal>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <li key={project.title}>
            <ProjectCard {...project} />
          </li>
        ))}
      </ul>

      <Certifications />
    </section>
  )
}
