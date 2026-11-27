'use client'

import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CalendarDays,
  CalendarCheck,
  CheckCircle2,
  TriangleAlert,
  Zap,
  Clock,
  ArrowRight,
  Phone,
  MessageCircle,
} from 'lucide-react'
import ApplyButton from './ApplyButton'
import {
  PET_PERMIT_PLANS,
  STANDARD_BUSINESS_DAYS,
  PET_PHONE,
  PET_PHONE_HREF,
  PET_WHATSAPP_URL,
  formatPrice,
} from '@/lib/pet-permit'

/* ------------------------------------------------------------------ */
/* Date helpers (local time, yyyy-mm-dd)                               */
/* ------------------------------------------------------------------ */

const parseLocal = (s: string) => {
  const [y, m, d] = s.split('-').map(Number)
  return new Date(y, m - 1, d)
}

const toISO = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

const addDays = (d: Date, n: number) => {
  const r = new Date(d)
  r.setDate(r.getDate() + n)
  return r
}

const isWeekday = (d: Date) => d.getDay() !== 0 && d.getDay() !== 6

const fmt = (d: Date) => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

type Verdict = 'past' | 'today' | 'standard' | 'expedited'

interface Assessment {
  verdict: Verdict
  days: number
  businessDays: number
  applyBy: Date
}

/**
 * Business days are counted strictly between today and the arrival date, so
 * the permit is in hand the day before travel. `applyBy` is the latest day a
 * Standard application still leaves STANDARD_BUSINESS_DAYS before arrival.
 */
function assess(arrival: Date, today: Date): Assessment {
  const days = Math.round((arrival.getTime() - today.getTime()) / 86_400_000)

  let businessDays = 0
  for (let d = addDays(today, 1); d < arrival; d = addDays(d, 1)) if (isWeekday(d)) businessDays++

  let d = addDays(arrival, -1)
  let counted = 0
  for (;;) {
    if (isWeekday(d) && ++counted === STANDARD_BUSINESS_DAYS) break
    d = addDays(d, -1)
  }
  const applyBy = addDays(d, -1)

  const verdict: Verdict =
    days < 0 ? 'past' : days === 0 ? 'today' : businessDays >= STANDARD_BUSINESS_DAYS ? 'standard' : 'expedited'

  return { verdict, days, businessDays, applyBy }
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export default function PermitTimingChecker() {
  const [date, setDate] = useState('')
  const [today, setToday] = useState<Date>()

  // Resolve "today" on the client only, so the server render can't disagree.
  useEffect(() => {
    const now = new Date()
    setToday(new Date(now.getFullYear(), now.getMonth(), now.getDate()))
  }, [])

  const result = useMemo(() => (date && today ? assess(parseLocal(date), today) : null), [date, today])
  const { standard, expedited } = PET_PERMIT_PLANS
  // Flying tomorrow, or no business days left: nudge them to message us too.
  const urgent = !!result && (result.days === 1 || result.businessDays === 0)

  return (
    <div className="relative overflow-hidden rounded-3xl bg-navy noise-overlay">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(60% 80% at 100% 0%, rgba(26,122,181,0.55) 0%, transparent 60%), radial-gradient(40% 60% at 0% 100%, rgba(245,197,24,0.12) 0%, transparent 70%)',
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 p-6 sm:p-8 md:p-12">
        {/* Input */}
        <div>
          <div className="inline-flex items-center gap-2 bg-white/10 text-gold font-montserrat font-semibold text-[11px] uppercase tracking-[0.18em] px-3 py-1.5 rounded-full mb-5">
            <CalendarCheck className="w-3.5 h-3.5" />
            Timing checker
          </div>
          <h3 className="font-montserrat font-bold text-2xl md:text-3xl text-white leading-tight mb-3">
            Will your permit be ready in time?
          </h3>
          <p className="font-inter text-white/65 leading-relaxed mb-7 max-w-md">
            Enter the date you and your pet land in The Bahamas. We&apos;ll tell you which service gets your permit
            approved before you arrive.
          </p>

          <label htmlFor="timing-date" className="block font-montserrat font-semibold text-sm text-white mb-2">
            Arrival date
          </label>
          <div className="relative max-w-sm">
            <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ocean-blue pointer-events-none" />
            <input
              id="timing-date"
              type="date"
              value={date}
              min={today ? toISO(today) : undefined}
              onChange={e => setDate(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-white text-navy font-montserrat font-semibold text-base border-2 border-transparent focus:border-gold focus:outline-none focus:ring-0 transition-colors"
            />
          </div>
          <p className="font-inter text-[11px] text-white/40 mt-3 max-w-sm leading-relaxed">
            Based on our published turnaround times. Standard excludes weekends; public holidays may add time.
          </p>
        </div>

        {/* Result */}
        <div className="min-h-[280px] rounded-2xl bg-white/[0.06] border border-white/10 backdrop-blur-sm p-6 md:p-7 flex">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={result?.verdict ?? 'empty'}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="w-full flex flex-col"
            >
              {!result && (
                <div className="m-auto text-center max-w-xs">
                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4">
                    <CalendarDays className="w-7 h-7 text-gold" />
                  </div>
                  <div className="font-montserrat font-bold text-white mb-1">Pick your arrival date</div>
                  <p className="font-inter text-sm text-white/55">
                    Standard takes {standard.turnaround}. Expedited takes {expedited.turnaround}.
                  </p>
                </div>
              )}

              {result?.verdict === 'past' && (
                <div className="m-auto text-center max-w-xs">
                  <div className="font-montserrat font-bold text-white mb-1">That date has passed</div>
                  <p className="font-inter text-sm text-white/55">Choose a date in the future.</p>
                </div>
              )}

              {result?.verdict === 'standard' && (
                <>
                  <Badge tone="green" icon={CheckCircle2}>
                    You&apos;re on track
                  </Badge>
                  <div className="font-montserrat font-bold text-xl md:text-2xl text-white mb-2">
                    Standard works for your trip
                  </div>
                  <p className="font-inter text-sm text-white/65 leading-relaxed mb-5">
                    {sameDay(result.applyBy, today) ? (
                      <>
                        Apply <span className="text-gold font-semibold">today</span> to get your permit with Standard
                        service.
                      </>
                    ) : (
                      <>
                        Apply by <span className="text-gold font-semibold">{fmt(result.applyBy)}</span> for Standard.
                        Applying now leaves you time to fix anything BAHFSA asks about.
                      </>
                    )}
                  </p>
                  <Stats days={result.days} businessDays={result.businessDays} />
                  <div className="mt-auto flex flex-col sm:flex-row gap-3">
                    <ApplyButton plan="standard" arrivalDate={date} className="btn-primary !px-6 gap-2 flex-1">
                      Apply for Standard · {formatPrice(standard.total)}
                      <ArrowRight className="w-4 h-4" />
                    </ApplyButton>
                  </div>
                </>
              )}

              {result?.verdict === 'expedited' && (
                <>
                  <Badge tone="gold" icon={Zap}>
                    Cutting it close
                  </Badge>
                  <div className="font-montserrat font-bold text-xl md:text-2xl text-white mb-2">
                    Choose Expedited to make your trip
                  </div>
                  <p className="font-inter text-sm text-white/65 leading-relaxed mb-5">
                    Standard needs {STANDARD_BUSINESS_DAYS} business days before you land and you have{' '}
                    {result.businessDays === 0 ? 'none' : result.businessDays}. Expedited gets your permit approved
                    within {expedited.turnaround}.
                    {urgent && ' Apply now, then message us on WhatsApp so we can confirm your timing.'}
                  </p>
                  <Stats days={result.days} businessDays={result.businessDays} />
                  <div className="mt-auto flex flex-col sm:flex-row gap-3">
                    <ApplyButton plan="expedited" arrivalDate={date} className="btn-primary !px-6 gap-2 flex-1">
                      Apply for Expedited · {formatPrice(expedited.total)}
                      <ArrowRight className="w-4 h-4" />
                    </ApplyButton>
                    {urgent && (
                      <a
                        href={PET_WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline-white !px-5 gap-2"
                      >
                        <MessageCircle className="w-4 h-4" />
                        WhatsApp
                      </a>
                    )}
                  </div>
                </>
              )}

              {result?.verdict === 'today' && (
                <>
                  <Badge tone="red" icon={TriangleAlert}>
                    Travelling today
                  </Badge>
                  <div className="font-montserrat font-bold text-xl md:text-2xl text-white mb-2">
                    Talk to us right now
                  </div>
                  <p className="font-inter text-sm text-white/65 leading-relaxed mb-6">
                    Your pet needs an approved permit before landing. Call or WhatsApp us now and we&apos;ll tell you
                    what we can do.
                  </p>
                  <div className="mt-auto flex flex-col sm:flex-row gap-3">
                    <a href={PET_PHONE_HREF} className="btn-primary !px-6 gap-2 flex-1">
                      <Phone className="w-4 h-4" />
                      {PET_PHONE}
                    </a>
                    <a
                      href={PET_WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline-white !px-5 gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp
                    </a>
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

const sameDay = (a: Date, b?: Date) => !!b && a.getTime() === b.getTime()

function Badge({
  tone,
  icon: Icon,
  children,
}: {
  tone: 'green' | 'gold' | 'red'
  icon: typeof Clock
  children: React.ReactNode
}) {
  const tones = {
    green: 'bg-emerald-400/15 text-emerald-300',
    gold: 'bg-gold/15 text-gold',
    red: 'bg-red-400/15 text-red-300',
  }
  return (
    <span
      className={`self-start inline-flex items-center gap-1.5 font-montserrat font-bold text-[11px] uppercase tracking-[0.14em] px-3 py-1.5 rounded-full mb-4 ${tones[tone]}`}
    >
      <Icon className="w-3.5 h-3.5" />
      {children}
    </span>
  )
}

function Stats({ days, businessDays }: { days: number; businessDays: number }) {
  return (
    <div className="grid grid-cols-2 gap-3 mb-6">
      {[
        [days, days === 1 ? 'day until arrival' : 'days until arrival'],
        [businessDays, businessDays === 1 ? 'business day' : 'business days'],
      ].map(([n, label]) => (
        <div key={label} className="rounded-xl bg-white/[0.06] px-4 py-3">
          <div className="font-montserrat font-extrabold text-2xl text-white tabular-nums">{n}</div>
          <div className="font-inter text-[11px] text-white/50">{label}</div>
        </div>
      ))}
    </div>
  )
}
