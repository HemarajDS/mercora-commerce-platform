import { ArrowRight, Boxes, ChartColumn, ShieldCheck, Truck } from 'lucide-react'
import { Link } from 'react-router-dom'

const highlights = [
  {
    title: 'Customer storefront',
    body: 'Modern product discovery, cart, checkout, and live order tracking designed for a polished B2C flow.',
    icon: Boxes,
  },
  {
    title: 'Dealer distribution',
    body: 'Dedicated dealer pricing, purchase orders, credit controls, quota checks, and approval workflows.',
    icon: Truck,
  },
  {
    title: 'Operational command',
    body: 'Inventory, notifications, payments, and CMS content managed from one portfolio-ready platform.',
    icon: ChartColumn,
  },
]

export function HomePage() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
          <div className="space-y-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-pine/20 bg-white/70 px-4 py-2 text-sm font-medium text-pine shadow-soft">
              <ShieldCheck size={16} />
              Built on Spring Boot microservices + React 18
            </span>
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.28em] text-clay">Portfolio-grade commerce engineering</p>
              <h1 className="max-w-4xl font-display text-5xl leading-[0.95] text-ink sm:text-6xl lg:text-7xl">
                One platform for retail storefronts, dealer networks, and content operations.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-ink/70">
                CommerceFlow combines customer shopping, B2B dealer ordering, CMS-driven content, and operational visibility
                into a single system designed to showcase enterprise full-stack architecture.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-pine px-6 py-3 text-sm font-semibold text-cloud shadow-soft transition hover:bg-ink"
              >
                Shop the storefront
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/admin"
                className="inline-flex items-center justify-center rounded-full border border-ink/15 bg-white/70 px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white"
              >
                Explore admin workspace
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -translate-x-6 translate-y-6 rounded-[2rem] bg-pine/10 blur-3xl" />
            <div className="relative rounded-[2rem] border border-ink/10 bg-white/75 p-6 shadow-soft backdrop-blur">
              <div className="grid gap-4 sm:grid-cols-2">
                <article className="rounded-3xl bg-ink px-5 py-6 text-cloud">
                  <p className="text-sm uppercase tracking-[0.2em] text-cloud/55">Revenue</p>
                  <p className="mt-4 font-display text-4xl">Rs 24.8L</p>
                  <p className="mt-2 text-sm text-cloud/70">Quarter-to-date order value across retail and dealer channels</p>
                </article>
                <article className="rounded-3xl bg-sand px-5 py-6 text-ink">
                  <p className="text-sm uppercase tracking-[0.2em] text-ink/50">Live ops</p>
                  <p className="mt-4 font-display text-4xl">118</p>
                  <p className="mt-2 text-sm text-ink/70">Open orders actively moving through allocation and fulfillment</p>
                </article>
                <article className="rounded-3xl border border-ink/10 bg-cloud/80 px-5 py-6">
                  <p className="text-sm uppercase tracking-[0.2em] text-ink/50">Dealer credit used</p>
                  <p className="mt-4 font-display text-4xl">64%</p>
                  <p className="mt-2 text-sm text-ink/70">Approval-aware PO flow with quota and credit tracking</p>
                </article>
                <article className="rounded-3xl border border-ink/10 bg-cloud/80 px-5 py-6">
                  <p className="text-sm uppercase tracking-[0.2em] text-ink/50">CMS status</p>
                  <p className="mt-4 font-display text-4xl">9</p>
                  <p className="mt-2 text-sm text-ink/70">Pages under active draft, preview, and publish workflows</p>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          {highlights.map(({ title, body, icon: Icon }) => (
            <article key={title} className="rounded-[1.75rem] border border-ink/10 bg-white/70 p-6 shadow-soft">
              <div className="inline-flex rounded-2xl bg-clay/10 p-3 text-clay">
                <Icon size={20} />
              </div>
              <h2 className="mt-5 font-display text-2xl">{title}</h2>
              <p className="mt-3 text-base leading-7 text-ink/70">{body}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
