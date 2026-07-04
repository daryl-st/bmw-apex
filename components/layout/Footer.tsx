import { FOOTER_LINKS, MODEL_CREDIT } from '@/lib/constants'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      data-section="footer"
      className="relative z-10 flex min-h-[40vh] flex-col items-center justify-center gap-6 px-6 py-16 text-center"
    >
      <div className="flex flex-wrap items-center justify-center gap-8">
        <a
          href={FOOTER_LINKS.contact}
          className="text-xs uppercase tracking-[0.2em] text-silver transition-colors hover:text-white focus:outline-none focus-visible:text-white"
        >
          Contact
        </a>
        <a
          href={FOOTER_LINKS.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs uppercase tracking-[0.2em] text-silver transition-colors hover:text-white focus:outline-none focus-visible:text-white"
        >
          GitHub
        </a>
        <a
          href={FOOTER_LINKS.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs uppercase tracking-[0.2em] text-silver transition-colors hover:text-white focus:outline-none focus-visible:text-white"
        >
          LinkedIn
        </a>
      </div>
      <p className="max-w-lg text-xs leading-relaxed text-white/40">
        &quot;{MODEL_CREDIT.title}&quot; (
        <a
          href={MODEL_CREDIT.url}
          target="_blank"
          rel="noopener noreferrer"
          className="underline transition-colors hover:text-white/60"
        >
          {MODEL_CREDIT.url}
        </a>
        ) by {MODEL_CREDIT.author} is licensed under{' '}
        <a
          href={MODEL_CREDIT.license}
          target="_blank"
          rel="noopener noreferrer"
          className="underline transition-colors hover:text-white/60"
        >
          {MODEL_CREDIT.licenseName}
        </a>
        .
      </p>
      <p className="text-xs text-white/30">
        &copy; {year} BMW XM Experience. Interactive showcase.
      </p>
    </footer>
  )
}
