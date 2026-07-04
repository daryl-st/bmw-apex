'use client'

import { NAV_LINKS } from '@/lib/constants'
import { scrollToSection } from '@/hooks/useScrollProgress'

export function Navbar() {
  return (
    <nav className="fixed top-0 z-50 flex w-full items-center justify-between px-6 py-5 md:px-12">
      <button
        type="button"
        onClick={() => scrollToSection('hero')}
        className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-bmw-blue"
        aria-label="BMW Vision Apex home"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/5">
          <span className="font-display text-xs font-bold tracking-wider text-white">BMW</span>
        </div>
      </button>

      <ul className="hidden items-center gap-8 md:flex">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <button
              type="button"
              onClick={() => scrollToSection(link.href.replace('#', ''))}
              className="text-xs uppercase tracking-[0.2em] text-silver transition-colors hover:text-white focus:outline-none focus-visible:text-white"
            >
              {link.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  )
}
