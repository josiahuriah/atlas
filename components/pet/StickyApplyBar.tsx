'use client'

import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import ApplyButton from './ApplyButton'
import { PET_PERMIT_PLANS, formatPrice } from '@/lib/pet-permit'

/**
 * Mobile-only floating CTA. Appears once the hero has scrolled away and hides
 * again while the application form is on screen. Sits to the left of the
 * global WhatsApp button so the two never overlap.
 */
export default function StickyApplyBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('pet-hero')
    const apply = document.getElementById('apply')
    if (!hero || !apply) return

    const inView = { hero: true, apply: false }
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.target === hero) inView.hero = e.isIntersecting
        if (e.target === apply) inView.apply = e.isIntersecting
      })
      setVisible(!inView.hero && !inView.apply)
    })
    io.observe(hero)
    io.observe(apply)
    return () => io.disconnect()
  }, [])

  return (
    <div
      aria-hidden={!visible}
      className={`lg:hidden fixed bottom-6 left-4 right-24 z-40 transition-all duration-300 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0 pointer-events-none'
      }`}
    >
      <ApplyButton
        tabIndex={visible ? 0 : -1}
        className="flex items-center justify-between h-14 rounded-full bg-gold text-navy pl-6 pr-2 shadow-xl shadow-navy/25 font-montserrat font-bold active:scale-[0.98] transition-transform"
      >
        <span className="text-sm">
          Start application
          <span className="font-inter font-medium text-navy/60 ml-1.5">
            from {formatPrice(PET_PERMIT_PLANS.standard.total)}
          </span>
        </span>
        <span className="w-10 h-10 rounded-full bg-navy text-gold flex items-center justify-center">
          <ArrowRight className="w-4 h-4" />
        </span>
      </ApplyButton>
    </div>
  )
}
