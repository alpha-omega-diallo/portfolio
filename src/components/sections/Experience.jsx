import Reveal from '../common/Reveal'
import { BriefcaseIcon, GraduationCapIcon, HeartHandIcon, MapPinIcon } from '../common/icons'
import { EXPERIENCES, FORMATIONS } from '../../data/experience'

const EXPERIENCE_ICONS = {
  job: BriefcaseIcon,
  volunteer: HeartHandIcon,
}

function TimelineItem({ Icon, title, organization, location, status, description, delay }) {
  return (
    <Reveal as="li" delay={delay} className="relative pl-12">
      <span className="absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-600 ring-4 ring-white dark:bg-blue-500/10 dark:text-blue-400 dark:ring-slate-950">
        <Icon className="h-4 w-4" />
      </span>
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          <h4 className="font-semibold text-slate-900 dark:text-white">{title}</h4>
          {status && (
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
              {status}
            </span>
          )}
        </div>
        <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">{organization}</p>
        <p className="mt-1 flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
          <MapPinIcon className="h-3.5 w-3.5" />
          {location}
        </p>
        {description && (
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{description}</p>
        )}
      </div>
    </Reveal>
  )
}

function Timeline({ title, items, getIcon }) {
  return (
    <div>
      <Reveal>
        <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{title}</h3>
      </Reveal>
      <ol className="relative mt-6 space-y-6 before:absolute before:left-[17px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-slate-200 dark:before:bg-slate-800">
        {items.map((item, index) => (
          <TimelineItem key={item.title} Icon={getIcon(item)} delay={index * 100} {...item} />
        ))}
      </ol>
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-4 py-24 sm:px-6">
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-widest text-blue-600 dark:text-blue-400">
          Parcours
        </p>
      </Reveal>
      <Reveal delay={100}>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Formations &amp; expériences
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-12 md:grid-cols-2">
        <Timeline title="Formations" items={FORMATIONS} getIcon={() => GraduationCapIcon} />
        <Timeline
          title="Expériences & engagement"
          items={EXPERIENCES}
          getIcon={(item) => EXPERIENCE_ICONS[item.type]}
        />
      </div>
    </section>
  )
}
