import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { BookUser, Camera, ChevronDown, ClipboardList, FileText } from 'lucide-react'
import WaveDivider from '@/components/WaveDivider'
import { PET_GUIDE_URL, PET_PERMIT_PLANS, formatMoney } from '@/lib/pet-permit'

export const metadata: Metadata = {
  title: 'Bahamas Pet Import Permit for Dogs & Cats',
  description:
    'Bringing your dog or cat to The Bahamas from the US? See Atlas Brokerage’s pet permit prices and submit your application online.',
}

const applicationUrl = '/pet-permit'

const documents = [
  {
    icon: FileText,
    title: 'Official vaccination record',
    description:
      'Ask your vet for the record showing the clinic, veterinarian, pet details and microchip number, vaccinations, treatments and validity dates. Payment receipts and invoices cannot be used.',
  },
  {
    icon: Camera,
    title: 'Recent photo of your pet',
    description: 'Choose a clear, recent picture of the dog or cat you’re bringing.',
  },
  {
    icon: BookUser,
    title: 'Traveller’s passport',
    description: 'Have the passport photo page of the person travelling with the pet ready to upload.',
  },
]

const questions = [
  {
    question: 'When should I start my application?',
    answer:
      'Start 1–2 weeks before travel if you already have all the required documents. Allow time to get any missing records from your vet and account for weekends and public holidays.',
  },
  {
    question: 'Can I get a permit when I arrive?',
    answer:
      'Your pet needs an approved BAHFSA import permit before arrival in The Bahamas. This applies to short visits as well as longer stays.',
  },
  {
    question: 'Which dogs and cats can apply?',
    answer:
      'Dogs and cats must be more than six months old and meet BAHFSA’s veterinary requirements. The guide covers the vaccination and parasite requirements and explains when rabies vaccine timing matters.',
  },
  {
    question: 'What if a vaccine expires during our stay?',
    answer:
      'Your pet’s vaccinations should remain valid through your departure from The Bahamas. If one is due to expire during your stay, talk to your vet before travel.',
  },
]

export default function PetImportLandingPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-20 pt-14 sm:px-8 lg:grid-cols-[1fr_0.9fr] lg:gap-14 lg:pb-28 lg:pt-20">
          <div>
            <p className="mb-5 flex items-center gap-3 font-montserrat text-sm font-bold uppercase tracking-widest text-gold">
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              US to The Bahamas · Dogs &amp; cats
            </p>
            <h1 className="max-w-2xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Bahamas Pet <span className="text-gold">Import Permits</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
              Bring your dog or cat to The Bahamas. Complete Atlas’s online application
              and upload your documents. Our Nassau team handles Click2Clear registration
              and submits your permit application to BAHFSA.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href={applicationUrl} className="btn-primary">Start application</Link>
              <a href="#pricing" className="btn-outline-white">View pricing</a>
            </div>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden rounded-3xl border border-white/15 shadow-2xl sm:aspect-[3/2] lg:aspect-[5/4]">
            <Image
              src="/blog/pet-blog-img-1.jpg"
              alt="A dog and cat together on a beach"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <WaveDivider fill="#ffffff" variant="layered" className="absolute inset-x-0 bottom-0" />
      </section>

      <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-28 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <h2 id="pricing-title" className="text-3xl font-extrabold text-navy sm:text-4xl">Pet permit pricing</h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed">
            Both options include the permit fee, VAT on the permit, and Atlas’s brokerage service.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {Object.values(PET_PERMIT_PLANS).map((plan) => (
              <article key={plan.id} className="rounded-3xl border border-navy/15 bg-sky-blue/60 p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-xl font-bold text-navy">{plan.name}</h3>
                  <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy">
                    {plan.turnaround}
                  </span>
                </div>
                <p className="mt-4 font-montserrat text-4xl font-extrabold text-navy">{formatMoney(plan.total)}</p>
                <dl className="mt-5 space-y-2 border-t border-navy/15 pt-4 text-sm">
                  <div className="flex justify-between gap-3"><dt>Pet permit</dt><dd>{formatMoney(plan.permit)}</dd></div>
                  <div className="flex justify-between gap-3"><dt>VAT on permit</dt><dd>{formatMoney(plan.vat)}</dd></div>
                  <div className="flex justify-between gap-3"><dt>Brokerage fee</dt><dd>{formatMoney(plan.brokerage)}</dd></div>
                </dl>
              </article>
            ))}
          </div>
          <p className="mt-5 text-sm leading-relaxed text-near-black/75">
            Select your service level in the application. BAHFSA reviews applications and issues permits.
          </p>
          <Link href={applicationUrl} className="btn-primary mt-5">Start application</Link>
        </div>
      </section>

      <section aria-labelledby="documents-title" className="bg-sky-blue py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <h2 id="documents-title" className="text-3xl font-extrabold text-navy sm:text-4xl">Have these ready to upload</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {documents.map(({ icon: Icon, title, description }) => (
              <article key={title} className="rounded-2xl bg-white p-6">
                <Icon aria-hidden="true" className="mb-4 h-6 w-6 text-ocean-blue" />
                <h3 className="text-lg font-bold text-navy">{title}</h3>
                <p className="mt-2 text-base leading-relaxed">{description}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 flex items-start gap-3 text-base leading-relaxed">
            <ClipboardList aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-ocean-blue" />
            In the application, enter the traveller’s details, add your pet’s information, and upload your documents.
          </p>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <h2 id="faq-title" className="text-3xl font-extrabold text-navy sm:text-4xl">Pet permit FAQs</h2>
          <div className="mt-7 divide-y divide-navy/10 border-y border-navy/10">
            {questions.map(({ question, answer }) => (
              <details key={question} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold text-navy [&::-webkit-details-marker]:hidden">
                  {question}
                  <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 group-open:rotate-180" />
                </summary>
                <p className="max-w-3xl pb-5 text-base leading-relaxed">{answer}</p>
              </details>
            ))}
          </div>
          <Link href={PET_GUIDE_URL} className="mt-6 inline-block font-semibold text-navy underline underline-offset-4">
            Read Atlas’s guide to bringing your pet to The Bahamas
          </Link>
        </div>
      </section>

      <section aria-labelledby="apply-title" className="bg-navy py-14 text-white sm:py-16">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-6 px-6 sm:px-8">
          <h2 id="apply-title" className="text-3xl font-extrabold">Ready to apply for your pet permit?</h2>
          <Link href={applicationUrl} className="btn-primary">Start application</Link>
        </div>
      </section>
    </>
  )
}
