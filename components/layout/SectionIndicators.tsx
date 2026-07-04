'use client'

import { SECTIONS } from '@/lib/sections'
import { scrollToSection } from '@/hooks/useScrollProgress'
import { useSection } from '@/hooks/useSection'

export function SectionIndicators() {
  const { activeSection } = useSection()
  const visibleSections = SECTIONS.filter((s) => s.id !== 'footer')

  return (
    <div className="fixed right-6 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-3 md:flex">
      {visibleSections.map((section) => {
        const isActive = activeSection === section.id
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => scrollToSection(section.id)}
            className="group flex items-center justify-end gap-3 focus:outline-none"
            aria-label={`Go to ${section.label}`}
            aria-current={isActive ? 'true' : undefined}
          >
            <span
              className={`text-[10px] uppercase tracking-[0.15em] transition-all duration-300 ${
                isActive ? 'opacity-100 text-white' : 'opacity-0 text-silver group-hover:opacity-70'
              }`}
            >
              {section.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? 'h-3 w-3 bg-bmw-blue'
                  : 'h-2 w-2 bg-white/30 group-hover:bg-white/60'
              }`}
            />
          </button>
        )
      })}
    </div>
  )
}
