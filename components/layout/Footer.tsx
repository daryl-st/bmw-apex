import { FOOTER_LINKS } from '@/lib/constants'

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
      <p className="text-xs text-white/30">
        &copy; {year} BMW Vision Apex. Concept experience.
      </p>
    </footer>
  )
}
