import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  PawPrint,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  BadgeCheck,
  Zap,
  Clock,
  ListChecks,
  DollarSign,
  ClipboardCheck,
  FileText,
  Camera,
  BookUser,
  Receipt,
  PlaneLanding,
  Laptop,
  ShieldCheck,
  Plane,
  Lock,
  Check,
  Anchor,
  Headset,
  Phone,
  MessageCircle,
  BookOpen,
} from 'lucide-react'
import WaveDivider from '@/components/WaveDivider'
import AnimatedSection from '@/components/AnimatedSection'
import FaqAccordion from '@/components/FaqAccordion'
import PetPermitForm from '@/components/pet/PetPermitForm'
import ApplyButton from '@/components/pet/ApplyButton'
import PermitTimingChecker from '@/components/pet/PermitTimingChecker'
import StickyApplyBar from '@/components/pet/StickyApplyBar'
import {
  PET_PERMIT_PLANS,
  PET_GUIDE_URL,
  PET_PHONE,
  PET_PHONE_HREF,
  PET_WHATSAPP_URL,
  formatMoney,
  formatPrice,
  type PetPermitPlan,
} from '@/lib/pet-permit'

const { standard, expedited } = PET_PERMIT_PLANS

export const metadata: Metadata = {
  title: 'Bahamas Pet Permit — Bring Your Dog or Cat',
  description: `Bringing a dog or cat to The Bahamas? Apply online and we'll secure your BAHFSA pet permit — ${formatPrice(
    standard.total,
  )} in ${standard.turnaround} or ${formatPrice(expedited.total)} expedited in ${
    expedited.turnaround
  }. Click2Clear registration included.`,
  openGraph: {
    title: 'Bring your best friend to The Bahamas | Atlas Brokerage',
    description:
      'Apply online for your BAHFSA pet permit in three simple steps. Approved in as little as 24 hours.',
    images: [{ url: '/blog/pet-blog-img-1.jpg', width: 1672, height: 941 }],
  },
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const stats = [
  { icon: Zap, value: '24 hrs', label: 'Expedited permit approval' },
  { icon: ListChecks, value: '3 steps', label: 'Simple online application' },
  { icon: DollarSign, value: formatPrice(standard.total), label: 'All-in standard price' },
  { icon: ClipboardCheck, value: 'Included', label: 'Click2Clear registration' },
]

const pitfalls = [
  {
    icon: PlaneLanding,
    title: "Permits can't be sorted at the airport",
    text: "Your pet's permit must be approved before you land. Without one, your pet may be refused entry.",
    fix: 'We get your permit approved before you fly.',
  },
  {
    icon: Receipt,
    title: 'Vet receipts get rejected',
    text: "BAHFSA needs an official vaccination record. An invoice doesn't count, even if it lists every vaccine.",
    fix: "We review your records before they're submitted.",
  },
  {
    icon: CalendarDays,
    title: "Weekends don't count",
    text: 'BAHFSA approval alone takes 3 business days, so a Thursday request can slip into next week.',
    fix: `Short on time? Expedited gets you approved in ${expedited.turnaround}.`,
  },
]

const steps = [
  {
    icon: Laptop,
    title: 'Apply online',
    text: 'Tell us about you, your pet and your arrival date, then upload three documents.',
    tag: '3 quick steps',
  },
  {
    icon: ShieldCheck,
    title: 'We handle the paperwork',
    text: 'We register you on Click2Clear, check your records and submit your permit to BAHFSA.',
    tag: 'Click2Clear included',
  },
  {
    icon: Plane,
    title: 'Arrive together',
    text: 'Your approved permit comes back to you before you fly, so arrival day is the easy part.',
    tag: `From ${expedited.turnaround}`,
  },
]

const documents = [
  { icon: FileText, label: 'Official vaccination record', text: 'Shows the clinic, vet, pet details and validity.' },
  { icon: Camera, label: 'A picture of your pet', text: 'Clear and recent.' },
  { icon: BookUser, label: "Consignee's passport", text: 'Photo page of the person travelling with the pet.' },
]

const nextSteps = [
  'Submit your application and documents',
  'Pay securely with PayPal',
  'We process your permit and keep you updated',
]

const faqs = [
  {
    question: 'How far in advance should I apply for a pet permit?',
    answer: `We recommend starting at least one week before you travel. Our Standard service takes ${standard.turnaround}. If you're travelling sooner, Expedited gets your permit approved within ${expedited.turnaround}.`,
  },
  {
    question: 'Can I get a pet permit when I land in The Bahamas?',
    answer: 'No. Your pet permit must be approved before your pet arrives. Without one, your pet may be refused entry.',
  },
  {
    question: 'What documents do I need to apply?',
    answer:
      "Three things: your pet's official vaccination record, a clear and recent photo of your pet, and the photo page of the travelling consignee's passport.",
  },
  {
    question: 'My vet gave me a receipt that lists the vaccines. Is that enough?',
    answer:
      "No. BAHFSA requires an official vaccination record showing the clinic, the veterinarian, your pet's full details including microchip number, and how long each vaccine is valid. Receipts are not accepted.",
  },
  {
    question: "My pet's vaccines expire while I'm in The Bahamas. Is that a problem?",
    answer:
      "It can be. Your pet's vaccinations should remain valid up to the date you plan to leave The Bahamas. If a vaccine is due to expire during your stay, speak with your vet about a booster before you travel.",
  },
  {
    question: 'Do I need to register with Click2Clear myself?',
    answer:
      "No. Your pet's entry is processed through the Bahamas Customs Click2Clear system, and we handle your registration as part of our brokerage service.",
  },
  {
    question: 'How do I pay?',
    answer: `Submit your application, then pay securely with PayPal. Prices are in Bahamian dollars: ${formatMoney(
      standard.total,
    )} for Standard or ${formatMoney(
      expedited.total,
    )} for Expedited, including the BAHFSA permit fee, VAT and our brokerage fee.`,
  },
  {
    question: "I'm bringing a bird, rabbit or reptile. Can you help?",
    answer: `Yes, but other animals follow different procedures, so this application is for dogs and cats only. Call or WhatsApp us on ${PET_PHONE} and we'll advise on what your animal needs.`,
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Bahamas Pet Permit Application',
      serviceType: 'Pet import permit (BAHFSA)',
      provider: { '@type': 'LocalBusiness', name: 'Atlas Brokerage', url: 'https://www.atlasbrokerage.bs' },
      areaServed: { '@type': 'Country', name: 'The Bahamas' },
      offers: [standard, expedited].map(p => ({
        '@type': 'Offer',
        name: `${p.name} pet permit`,
        price: p.total.toFixed(2),
        priceCurrency: 'BSD',
        description: `Approved pet permit in ${p.turnaround}`,
      })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map(f => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function PetPermitPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ===== HERO ===== */}
      <section id="pet-hero" className="relative bg-navy overflow-hidden noise-overlay">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(50% 60% at 85% 35%, rgba(26,122,181,0.45) 0%, transparent 70%), radial-gradient(35% 45% at 5% 95%, rgba(245,197,24,0.10) 0%, transparent 70%)',
          }}
        />
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto section-padding pt-12 md:pt-20 pb-36 md:pb-48">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
            <div className="lg:col-span-6">
              <AnimatedSection>
                <div className="inline-flex items-center gap-2 bg-white/10 ring-1 ring-white/15 text-white/85 font-montserrat font-semibold text-xs tracking-wide px-3.5 py-2 rounded-full mb-7">
                  <PawPrint className="w-4 h-4 text-gold" />
                  BAHFSA pet permits for dogs &amp; cats
                </div>
              </AnimatedSection>

              <AnimatedSection delay={0.08}>
                <h1 className="font-montserrat font-extrabold text-4xl sm:text-5xl xl:text-6xl text-white leading-[1.08] mb-6">
                  Bring your best friend to{' '}
                  <span className="relative inline-block whitespace-nowrap text-gold">
                    The Bahamas.
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 300 12"
                      preserveAspectRatio="none"
                      className="absolute left-0 -bottom-2 w-full h-3 text-gold/50"
                    >
                      <path
                        d="M3 9 C 70 3, 160 2, 297 7"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </h1>
              </AnimatedSection>

              <AnimatedSection delay={0.16}>
                <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-xl mb-9">
                  We handle your BAHFSA pet permit and Click2Clear registration from start to finish. Apply online
                  in three simple steps and get approved in as little as {expedited.turnaround}.
                </p>
              </AnimatedSection>

              <AnimatedSection delay={0.24}>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 mb-5">
                  <ApplyButton className="btn-primary gap-2 !py-4 text-lg whitespace-nowrap shadow-lg shadow-gold/20">
                    Start My Pet Permit
                    <ArrowRight className="w-5 h-5" />
                  </ApplyButton>
                  <a
                    href="#timing"
                    className="group inline-flex items-center justify-center gap-2 py-3 whitespace-nowrap font-montserrat font-semibold text-white/85 hover:text-gold transition-colors"
                  >
                    <CalendarDays className="w-5 h-5 text-gold" />
                    Will it be ready in time?
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
                <p className="font-inter text-sm text-white/50 mb-10">
                  All-in from <span className="text-white font-semibold">{formatPrice(standard.total)}</span> ·{' '}
                  Expedited {expedited.turnaround} option · Secure PayPal checkout
                </p>
              </AnimatedSection>

              <AnimatedSection delay={0.32}>
                <ul className="flex flex-wrap gap-x-6 gap-y-3 pt-8 border-t border-white/10">
                  {['Licensed Bahamian customs broker', 'Click2Clear registration included', 'Records checked before submission'].map(
                    t => (
                      <li key={t} className="flex items-center gap-2 font-inter text-sm text-white/75">
                        <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                        {t}
                      </li>
                    ),
                  )}
                </ul>
              </AnimatedSection>
            </div>

            <div className="lg:col-span-6">
              <AnimatedSection delay={0.2}>
                <HeroVisual />
              </AnimatedSection>
            </div>
          </div>
        </div>

        <WaveDivider fill="#ffffff" variant="layered" className="absolute bottom-0 left-0 right-0" />
      </section>

      {/* ===== STATS STRIP ===== */}
      <section className="relative z-20 -mt-20 md:-mt-28 section-padding">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-gray-100 rounded-2xl overflow-hidden shadow-xl shadow-navy/10 ring-1 ring-gray-100">
              {stats.map(s => (
                <div key={s.label} className="bg-white p-5 md:p-7 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                  <div className="w-11 h-11 rounded-xl bg-sky-blue flex items-center justify-center shrink-0">
                    <s.icon className="w-5 h-5 text-ocean-blue" />
                  </div>
                  <div>
                    <div className="font-montserrat font-extrabold text-xl md:text-2xl text-navy leading-tight">
                      {s.value}
                    </div>
                    <div className="font-inter text-xs md:text-[13px] text-near-black/55">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== PITFALLS / WHY ATLAS ===== */}
      <section className="bg-white py-20 md:py-28 section-padding">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <AnimatedSection>
              <div className="relative max-w-md mx-auto lg:max-w-none">
                <div className="absolute -bottom-5 -left-5 w-2/3 h-2/3 rounded-3xl bg-sky-blue" />
                <div className="absolute -top-5 -right-5 w-24 h-24 rounded-2xl bg-gold/25" />
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-xl shadow-navy/10">
                  <Image
                    src="/blog/pet-blog-img-2.jpg"
                    alt="A woman cuddling her white Labrador outside her home"
                    fill
                    sizes="(min-width: 1024px) 40vw, 90vw"
                    className="object-cover object-[55%_center]"
                  />
                </div>
                <div className="absolute -bottom-6 right-4 sm:right-6 bg-navy rounded-2xl p-4 pr-5 shadow-xl shadow-navy/25 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gold flex items-center justify-center shrink-0">
                    <Anchor className="w-5 h-5 text-navy" />
                  </div>
                  <div>
                    <div className="font-montserrat font-bold text-sm text-white">Bahamian-owned</div>
                    <div className="font-inter text-xs text-white/60">Local experts in Nassau</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

          <div className="lg:col-span-7">
            <AnimatedSection>
              <Eyebrow>Why pet owners use Atlas</Eyebrow>
              <h2 className="font-montserrat font-bold text-3xl md:text-4xl text-navy leading-tight mb-4">
                One paperwork slip can ground your pet.
              </h2>
              <p className="text-near-black/60 text-lg leading-relaxed mb-10 max-w-2xl">
                BAHFSA is strict, and the most common problems only show up when it&apos;s too late to fix them. We
                catch them before they cost you your trip.
              </p>
            </AnimatedSection>

            <div className="space-y-4">
              {pitfalls.map((p, i) => (
                <AnimatedSection key={p.title} delay={i * 0.08}>
                  <div className="group flex gap-4 md:gap-5 rounded-2xl border-2 border-gray-100 p-5 md:p-6 hover:border-ocean-blue/25 hover:shadow-lg hover:shadow-ocean-blue/5 transition-all duration-300">
                    <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
                      <p.icon className="w-6 h-6 text-red-500" />
                    </div>
                    <div>
                      <h3 className="font-montserrat font-bold text-lg text-navy mb-1">{p.title}</h3>
                      <p className="font-inter text-sm text-near-black/60 leading-relaxed">{p.text}</p>
                      <p className="mt-3 inline-flex items-start gap-2 font-inter text-sm font-semibold text-navy bg-emerald-50 rounded-lg px-3 py-1.5">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        {p.fix}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      <WaveDivider fill="#EAF4FB" bg="#ffffff" variant="gentle" />

      {/* ===== HOW IT WORKS ===== */}
      <section className="bg-sky-blue py-20 md:py-24 section-padding">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-14">
              <Eyebrow center>How it works</Eyebrow>
              <h2 className="font-montserrat font-bold text-3xl md:text-4xl text-navy">
                From application to arrival in three steps
              </h2>
            </div>
          </AnimatedSection>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-[4.25rem] left-[17%] right-[17%] border-t-2 border-dashed border-ocean-blue/25"
            />
            {steps.map((s, i) => (
              <AnimatedSection key={s.title} delay={i * 0.12}>
                <div className="relative h-full bg-white rounded-2xl p-7 md:p-8 text-center shadow-sm hover:shadow-xl hover:shadow-navy/5 hover:-translate-y-1 transition-all duration-500">
                  <div className="relative w-[4.5rem] h-[4.5rem] mx-auto mb-6">
                    <div className="w-full h-full rounded-2xl bg-navy flex items-center justify-center">
                      <s.icon className="w-8 h-8 text-gold" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-gold text-navy font-montserrat font-extrabold text-sm flex items-center justify-center ring-4 ring-white">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="font-montserrat font-bold text-xl text-navy mb-3">{s.title}</h3>
                  <p className="text-near-black/60 leading-relaxed mb-5">{s.text}</p>
                  <span className="inline-block font-montserrat font-semibold text-xs text-ocean-blue bg-sky-blue rounded-full px-3 py-1.5">
                    {s.tag}
                  </span>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.2}>
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
              <ApplyButton className="btn-primary gap-2">
                Start My Pet Permit
                <ArrowRight className="w-5 h-5" />
              </ApplyButton>
              <Link
                href={PET_GUIDE_URL}
                className="inline-flex items-center gap-2 text-ocean-blue hover:text-navy font-semibold text-sm transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                Read the full pet import guide
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <WaveDivider fill="#ffffff" bg="#EAF4FB" variant="gentle" />

      {/* ===== PRICING + TIMING ===== */}
      <section id="pricing" className="bg-white py-20 md:py-24 section-padding scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-14">
              <Eyebrow center>Simple, all-in pricing</Eyebrow>
              <h2 className="font-montserrat font-bold text-3xl md:text-4xl text-navy mb-4">
                Choose how fast you need it
              </h2>
              <p className="text-near-black/60 text-lg max-w-2xl mx-auto">
                Every price includes the BAHFSA permit fee, VAT and our brokerage service. No surprises.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            <AnimatedSection>
              <PlanCard plan={standard} badge="Best value" tagline="For travellers who plan ahead" />
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <PlanCard plan={expedited} badge="Fastest" tagline="For last-minute trips" />
            </AnimatedSection>
          </div>

          <p className="mt-6 flex items-center justify-center gap-2 font-inter text-sm text-mid-grey text-center">
            <Lock className="w-4 h-4 shrink-0" />
            Prices in Bahamian dollars (BSD). Pay securely with PayPal after you apply.
          </p>

          <div id="timing" className="mt-16 md:mt-20 scroll-mt-28">
            <AnimatedSection>
              <PermitTimingChecker />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== APPLICATION ===== */}
      <section
        id="apply"
        className="scroll-mt-24 bg-gradient-to-b from-sky-blue via-sky-blue/60 to-white py-20 md:py-28 section-padding"
      >
        <div className="max-w-7xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-12">
              <Eyebrow center>Apply online</Eyebrow>
              <h2 className="font-montserrat font-bold text-3xl md:text-4xl text-navy mb-4">
                Start your pet permit application
              </h2>
              <p className="text-near-black/60 text-lg max-w-2xl mx-auto">
                Three short steps. Have your documents ready and you&apos;ll be done in no time.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr] gap-6 lg:gap-x-10 lg:gap-y-6">
            {/* Documents checklist — above the form on mobile, sidebar on desktop */}
            <aside className="lg:col-start-9 lg:col-span-4 lg:row-start-1 self-start">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h3 className="font-montserrat font-bold text-sm text-navy tracking-wide uppercase mb-5">
                  Have these ready
                </h3>
                <ul className="space-y-4">
                  {documents.map(d => (
                    <li key={d.label} className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-sky-blue flex items-center justify-center shrink-0">
                        <d.icon className="w-5 h-5 text-ocean-blue" />
                      </div>
                      <div>
                        <div className="font-montserrat font-semibold text-sm text-navy">{d.label}</div>
                        <div className="text-near-black/60 text-xs leading-relaxed">{d.text}</div>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-amber-50 border border-gold/30 px-4 py-3">
                  <Receipt className="w-4 h-4 text-deep-gold shrink-0 mt-0.5" />
                  <p className="font-inter text-xs leading-relaxed text-near-black/75">
                    <span className="font-semibold text-navy">Vet receipts aren&apos;t accepted.</span> Ask your clinic
                    for the official vaccination record.
                  </p>
                </div>
              </div>
            </aside>

            {/* Form */}
            <div className="lg:col-start-1 lg:col-span-8 lg:row-start-1 lg:row-span-2">
              <AnimatedSection>
                <div className="bg-white rounded-3xl shadow-xl shadow-navy/5 ring-1 ring-gray-100 p-6 sm:p-8 md:p-10">
                  <PetPermitForm />
                </div>
              </AnimatedSection>
            </div>

            {/* What's next + help */}
            <aside className="lg:col-start-9 lg:col-span-4 lg:row-start-2 self-start space-y-6">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h3 className="font-montserrat font-bold text-sm text-navy tracking-wide uppercase mb-5">
                  What happens next
                </h3>
                <ol className="space-y-4">
                  {nextSteps.map((t, i) => (
                    <li key={t} className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-full bg-navy text-gold font-montserrat font-bold text-xs flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <span className="font-inter text-sm text-near-black/75 pt-1">{t}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="relative overflow-hidden bg-navy rounded-2xl p-6">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                    <Headset className="w-5 h-5 text-gold" />
                  </div>
                  <div className="font-montserrat font-bold text-white leading-snug">
                    Questions? Talk to a real person.
                  </div>
                </div>
                <p className="text-white/60 text-sm mb-5">
                  Not sure your records qualify, or bringing an animal that isn&apos;t a dog or cat? We&apos;ll advise.
                </p>
                <div className="flex flex-col gap-2.5">
                  <a
                    href={PET_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] hover:bg-[#1ebe5b] text-white font-montserrat font-semibold text-sm py-3 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Chat on WhatsApp
                  </a>
                  <a
                    href={PET_PHONE_HREF}
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 hover:border-white/50 text-white font-montserrat font-semibold text-sm py-3 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    {PET_PHONE}
                  </a>
                </div>
              </div>

              <Link
                href={PET_GUIDE_URL}
                className="group block bg-white border border-gray-100 shadow-sm rounded-2xl p-6 hover:border-ocean-blue/30 hover:shadow-lg hover:shadow-ocean-blue/5 transition-all"
              >
                <div className="font-montserrat font-bold text-[10px] uppercase tracking-[0.16em] text-ocean-blue mb-2">
                  Import guide
                </div>
                <div className="font-montserrat font-bold text-navy mb-2 leading-snug">
                  How to Bring Your Pet into The Bahamas
                </div>
                <span className="inline-flex items-center gap-1.5 text-ocean-blue text-sm font-semibold">
                  Read the guide
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="bg-white py-20 md:py-24 section-padding">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4">
            <AnimatedSection>
              <Eyebrow>FAQ</Eyebrow>
              <h2 className="font-montserrat font-bold text-3xl md:text-4xl text-navy leading-tight mb-4">
                Pet permit questions, answered
              </h2>
              <p className="text-near-black/60 leading-relaxed mb-6">
                Can&apos;t find what you need? Message us and a member of our team will get back to you.
              </p>
              <a
                href={PET_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-ocean-blue hover:text-navy font-semibold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Ask us on WhatsApp
              </a>
            </AnimatedSection>
          </div>
          <div className="lg:col-span-8">
            <AnimatedSection delay={0.1}>
              <FaqAccordion items={faqs} />
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="relative overflow-hidden bg-navy py-24 md:py-32 section-padding">
        <Image
          src="/blog/pet-blog-img-1.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[center_60%]"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, rgba(0,51,102,0.72) 0%, rgba(0,30,60,0.88) 100%)' }}
        />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <div className="w-14 h-14 rounded-2xl bg-gold flex items-center justify-center mx-auto mb-7">
              <PawPrint className="w-7 h-7 text-navy" />
            </div>
            <h2 className="font-montserrat font-extrabold text-3xl md:text-5xl text-white leading-tight mb-5">
              Your pet&apos;s permit, sorted before you fly.
            </h2>
            <p className="text-white/65 text-lg md:text-xl max-w-xl mx-auto mb-10">
              Apply in three simple steps. We&apos;ll handle BAHFSA and Click2Clear so you can focus on the trip.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <ApplyButton className="btn-primary gap-2 !py-4 text-lg">
                Start My Pet Permit
                <ArrowRight className="w-5 h-5" />
              </ApplyButton>
              <a href={PET_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-outline-white gap-2 !py-4">
                <MessageCircle className="w-5 h-5" />
                Chat with us
              </a>
            </div>
            <p className="mt-8 font-inter text-sm text-white/45">
              Standard {formatPrice(standard.total)} · {standard.turnaround} &nbsp;|&nbsp; Expedited{' '}
              {formatPrice(expedited.total)} · {expedited.turnaround}
            </p>
          </AnimatedSection>
        </div>
      </section>

      <StickyApplyBar />
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Pieces                                                              */
/* ------------------------------------------------------------------ */

function Eyebrow({ children, center = false }: { children: ReactNode; center?: boolean }) {
  return (
    <div className={`flex items-center gap-3 mb-4 ${center ? 'justify-center' : ''}`}>
      <div className="h-px w-10 bg-gold" />
      <span className="text-ocean-blue font-montserrat font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase">
        {children}
      </span>
      {center && <div className="h-px w-10 bg-gold" />}
    </div>
  )
}

function HeroVisual() {
  return (
    <div className="relative mx-auto max-w-lg lg:max-w-none">
      <div className="absolute -inset-4 rounded-[2.5rem] border border-white/10 hidden sm:block" />
      <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-ocean-blue/40 blur-3xl" />

      <div className="relative aspect-[4/3] sm:aspect-[5/4] lg:aspect-[4/5] xl:aspect-square rounded-[2rem] overflow-hidden shadow-2xl shadow-black/40 ring-1 ring-white/10">
        <Image
          src="/blog/pet-blog-img-1.jpg"
          alt="A golden retriever and a tabby cat relaxing together on a Bahamian beach"
          fill
          priority
          sizes="(min-width: 1024px) 45vw, 90vw"
          className="object-cover object-[30%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
      </div>

      {/* Floating: approval */}
      <div className="absolute left-3 sm:-left-8 top-5 sm:top-10 motion-safe:animate-float">
        <div className="bg-white rounded-2xl shadow-xl shadow-navy/25 p-3 pr-4 sm:p-3.5 sm:pr-5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0">
            <BadgeCheck className="w-5 h-5 text-emerald-600" />
          </div>
          <div>
            <div className="font-montserrat font-bold text-[10px] uppercase tracking-[0.14em] text-mid-grey">
              BAHFSA pet permit
            </div>
            <div className="font-montserrat font-bold text-sm text-navy">Approved · Cleared to travel</div>
          </div>
        </div>
      </div>

      {/* Floating: expedited */}
      <div className="absolute right-3 sm:-right-6 bottom-5 sm:bottom-10 motion-safe:animate-float-delayed">
        <div className="bg-navy/90 backdrop-blur-md rounded-2xl ring-1 ring-white/15 shadow-xl shadow-black/30 p-4 sm:p-5">
          <div className="flex items-center gap-1.5 text-gold font-montserrat font-bold text-[10px] uppercase tracking-[0.16em] mb-1">
            <Zap className="w-3.5 h-3.5" />
            Expedited
          </div>
          <div className="font-montserrat font-extrabold text-2xl sm:text-3xl text-white leading-none mb-1">
            {expedited.turnaround}
          </div>
          <div className="font-inter text-[11px] text-white/60">to an approved permit</div>
        </div>
      </div>
    </div>
  )
}

function PlanCard({ plan, badge, tagline }: { plan: PetPermitPlan; badge: string; tagline: string }) {
  const dark = plan.id === 'expedited'
  const Icon = dark ? Zap : Clock
  const lines: [string, string][] = [
    [dark ? 'Expedited BAHFSA pet permit' : 'BAHFSA pet permit', formatMoney(plan.permit)],
    ['VAT on permit', formatMoney(plan.vat)],
    [dark ? 'Priority brokerage & Click2Clear' : 'Brokerage & Click2Clear', formatMoney(plan.brokerage)],
    ['Records checked before submission', 'Included'],
  ]

  return (
    <div
      className={`relative h-full rounded-3xl p-7 md:p-9 flex flex-col transition-all duration-500 hover:-translate-y-1 ${
        dark
          ? 'bg-navy text-white shadow-2xl shadow-navy/30'
          : 'bg-white border-2 border-gray-100 hover:border-ocean-blue/30 hover:shadow-xl hover:shadow-ocean-blue/5'
      }`}
    >
      {dark && (
        <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
      )}
      <span
        className={`absolute -top-3.5 right-7 font-montserrat font-bold text-[11px] uppercase tracking-[0.14em] px-3.5 py-1.5 rounded-full shadow-sm ${
          dark ? 'bg-gold text-navy' : 'bg-sky-blue text-ocean-blue ring-1 ring-ocean-blue/15'
        }`}
      >
        {badge}
      </span>

      <div className="flex items-center gap-3 mb-6">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center ${dark ? 'bg-white/10' : 'bg-sky-blue'}`}
        >
          <Icon className={`w-6 h-6 ${dark ? 'text-gold' : 'text-ocean-blue'}`} />
        </div>
        <div>
          <div className={`font-montserrat font-bold text-xl ${dark ? 'text-white' : 'text-navy'}`}>{plan.name}</div>
          <div className={`font-inter text-sm ${dark ? 'text-white/60' : 'text-mid-grey'}`}>{tagline}</div>
        </div>
      </div>

      <div className="flex items-end gap-2 mb-2">
        <span className={`font-montserrat font-extrabold text-5xl md:text-6xl leading-none ${dark ? 'text-white' : 'text-navy'}`}>
          {formatPrice(plan.total)}
        </span>
        <span className={`font-inter text-sm pb-1.5 ${dark ? 'text-white/50' : 'text-mid-grey'}`}>BSD all-in</span>
      </div>
      <div
        className={`inline-flex self-start items-center gap-1.5 font-montserrat font-semibold text-sm rounded-full px-3 py-1 mb-7 ${
          dark ? 'bg-gold/15 text-gold' : 'bg-sky-blue text-navy'
        }`}
      >
        <Clock className="w-3.5 h-3.5" />
        Approved in {plan.turnaround}
      </div>

      <ul className={`space-y-3 mb-8 pt-6 border-t ${dark ? 'border-white/10' : 'border-gray-100'}`}>
        {lines.map(([label, value]) => (
          <li key={label} className="flex items-start gap-3 font-inter text-sm">
            <span
              className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-px ${
                dark ? 'bg-gold/20' : 'bg-emerald-50'
              }`}
            >
              <Check className={`w-3 h-3 ${dark ? 'text-gold' : 'text-emerald-600'}`} strokeWidth={3} />
            </span>
            <span className={`flex-1 ${dark ? 'text-white/80' : 'text-near-black/75'}`}>{label}</span>
            <span className={`tabular-nums font-medium ${dark ? 'text-white/60' : 'text-mid-grey'}`}>{value}</span>
          </li>
        ))}
      </ul>

      <ApplyButton
        plan={plan.id}
        className={`mt-auto w-full gap-2 ${
          dark
            ? 'btn-primary'
            : 'inline-flex items-center justify-center px-8 py-3.5 rounded-md bg-navy text-white font-montserrat font-semibold hover:bg-ocean-blue transition-all duration-300 active:scale-[0.98]'
        }`}
      >
        Choose {plan.name}
        <ArrowRight className="w-4 h-4" />
      </ApplyButton>
    </div>
  )
}
