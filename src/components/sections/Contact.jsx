import { useState } from 'react'
import Reveal from '../common/Reveal'
import {
  DownloadIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  SendIcon,
} from '../common/icons'
import { CONTACT, SOCIAL_LINKS } from '../../data/contact'

const SOCIAL_ICONS = { GitHub: GithubIcon, LinkedIn: LinkedinIcon, Email: MailIcon }

const INPUT_CLASSES =
  'mt-1 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:bg-slate-900 dark:text-white'

function ContactForm() {
  const [form, setForm] = useState({ name: '', subject: '', message: '' })

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  // Sans serveur : le formulaire ouvre la messagerie du visiteur avec le message pré-rempli.
  const handleSubmit = (event) => {
    event.preventDefault()
    const subject = form.subject || `Contact depuis le portfolio — ${form.name}`
    const body = `${form.message}\n\n— ${form.name}`
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div>
        <label htmlFor="contact-name" className="text-sm font-medium text-slate-700 dark:text-slate-200">
          Nom
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          className={INPUT_CLASSES}
        />
      </div>
      <div>
        <label htmlFor="contact-subject" className="text-sm font-medium text-slate-700 dark:text-slate-200">
          Objet
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          placeholder="Proposition d'alternance, question…"
          value={form.subject}
          onChange={handleChange}
          className={INPUT_CLASSES}
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="text-sm font-medium text-slate-700 dark:text-slate-200">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={form.message}
          onChange={handleChange}
          className={`${INPUT_CLASSES} resize-y`}
        />
      </div>
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
      >
        <SendIcon className="h-4 w-4" />
        Envoyer le message
      </button>
    </form>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-4 py-24 sm:px-6">
      <Reveal>
        <p className="text-sm font-medium uppercase tracking-widest text-blue-600 dark:text-blue-400">
          Contact
        </p>
      </Reveal>
      <Reveal delay={100}>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Travaillons ensemble
        </h2>
      </Reveal>

      <div className="mt-12 grid gap-12 md:grid-cols-5">
        <Reveal direction="right" className="md:col-span-2">
          <p className="text-slate-600 dark:text-slate-300">
            Je recherche une <strong className="font-semibold text-slate-900 dark:text-white">alternance en sécurité informatique</strong>.
            Une proposition, une question ou simplement envie d&apos;échanger ? Écrivez-moi, je
            réponds rapidement.
          </p>

          <a
            href={CONTACT.cvPath}
            download
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400"
          >
            <DownloadIcon className="h-4 w-4" />
            Télécharger mon CV
          </a>

          <ul className="mt-8 space-y-4 text-sm">
            {SOCIAL_LINKS.map(({ label, href }) => {
              const Icon = SOCIAL_ICONS[label]
              const isExternal = href.startsWith('http')
              return (
                <li key={label}>
                  <a
                    href={href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-3 font-medium text-slate-700 hover:text-blue-600 dark:text-slate-200 dark:hover:text-blue-400"
                  >
                    <Icon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    {label === 'Email' ? CONTACT.email : label}
                  </a>
                </li>
              )
            })}
            <li className="inline-flex items-center gap-3 text-slate-600 dark:text-slate-300">
              <MapPinIcon className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              {CONTACT.location}
            </li>
          </ul>
        </Reveal>

        <Reveal direction="left" delay={100} className="md:col-span-3">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  )
}
