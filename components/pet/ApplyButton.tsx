'use client'

import type { ReactNode } from 'react'
import { PLAN_SELECT_EVENT, type PlanSelectDetail, type ServiceLevel } from '@/lib/pet-permit'

export function selectPlan(detail: PlanSelectDetail) {
  window.dispatchEvent(new CustomEvent<PlanSelectDetail>(PLAN_SELECT_EVENT, { detail }))
}

interface ApplyButtonProps {
  /** Preselect this plan in the permit form. */
  plan?: ServiceLevel
  /** Prefill the arrival date (yyyy-mm-dd) in the permit form. */
  arrivalDate?: string
  className?: string
  children: ReactNode
  tabIndex?: number
}

/**
 * Jumps to the #apply section. When a plan is given it is preselected in the
 * form, so a visitor's choice on a pricing card or the timing checker carries
 * straight into their application. Works as a plain anchor without JS.
 */
export default function ApplyButton({ plan, arrivalDate, className, children, tabIndex }: ApplyButtonProps) {
  return (
    <a
      href="#apply"
      className={className}
      tabIndex={tabIndex}
      onClick={() => {
        if (plan) selectPlan({ plan, arrivalDate })
      }}
    >
      {children}
    </a>
  )
}
