import { useQuery } from '@tanstack/react-query'
import { AlertTriangle, ArrowUpRight, Boxes, CircleDot, PackageCheck, ShieldCheck, TrendingUp } from 'lucide-react'
import { formatCurrency } from '../data/storefront'
import { fetchDashboardMetrics } from '../lib/adminDashboard'

function MetricCard({
  label,
  value,
  body,
  icon: Icon,
}: {
  label: string
  value: string
  body: string
  icon: typeof TrendingUp
}) {
  return (
    <article className="rounded-[1.75rem] border border-ink/10 bg-white/75 p-6 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-clay">{label}</p>
          <p className="mt-3 font-display text-4xl text-ink">{value}</p>
        </div>
        <div className="rounded-2xl bg-pine/10 p-3 text-pine">
          <Icon size={20} />
        </div>
      </div>
      <p className="mt-4 text-sm leading-7 text-ink/65">{body}</p>
    </article>
  )
}

export function AdminPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: fetchDashboardMetrics,
  })

  if (isLoading || !data) {
    return (
      <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="rounded-[2rem] border border-ink/10 bg-white/75 p-8 shadow-soft">
          <p className="text-sm uppercase tracking-[0.24em] text-clay">Admin workspace</p>
          <h1 className="mt-4 font-display text-5xl leading-tight text-ink">Loading live commerce analytics...</h1>
        </div>
      </main>
    )
  }

  const maxRevenue = Math.max(...data.monthlyRevenue.map((entry) => entry.value), 1)
  const maxCategory = Math.max(...data.categoryMix.map((entry) => entry.value), 1)

  return (
    <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      <section className="rounded-[2rem] border border-ink/10 bg-white/75 p-8 shadow-soft">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.24em] text-clay">Admin workspace</p>
            <h1 className="mt-4 font-display text-5xl leading-tight text-ink">Dynamic analytics for catalog, orders, and fulfillment readiness.</h1>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-ink/70">
              This dashboard derives live metrics from the current product catalog and order history so the portfolio reads like a working control room, not a static admin mockup.
            </p>
          </div>

          <div className="rounded-[1.5rem] bg-ink px-6 py-5 text-cloud">
            <p className="text-xs uppercase tracking-[0.22em] text-cloud/55">Operator signal</p>
            <div className="mt-3 flex items-center gap-3">
              <ArrowUpRight size={20} className="text-gold" />
              <p className="font-display text-4xl">{data.conversionSignal}%</p>
            </div>
            <p className="mt-2 text-sm leading-6 text-cloud/70">Composite storefront signal based on catalog depth, order volume, and current transaction activity.</p>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Gross revenue"
          value={formatCurrency(data.grossRevenue)}
          body="Revenue estimate derived from current order history and used here as an executive-style headline metric."
          icon={TrendingUp}
        />
        <MetricCard
          label="Average order value"
          value={formatCurrency(data.averageOrderValue)}
          body="AOV helps frame product mix quality and how effectively the storefront is moving shoppers into higher-value baskets."
          icon={ShieldCheck}
        />
        <MetricCard
          label="Published catalog"
          value={String(data.publishedProducts)}
          body="Total customer-visible products currently contributing to discovery, merchandising, and revenue opportunity."
          icon={Boxes}
        />
        <MetricCard
          label="Low-stock variants"
          value={String(data.lowStockVariants)}
          body="Variant-level stock pressure pulled from the catalog payload to surface replenishment risk in the admin view."
          icon={PackageCheck}
        />
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <article className="rounded-[2rem] border border-ink/10 bg-white/75 p-6 shadow-soft sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.22em] text-clay">Revenue trend</p>
              <h2 className="mt-2 font-display text-3xl text-ink">Monthly revenue pulse</h2>
            </div>
            <div className="rounded-full bg-pine/10 px-4 py-2 text-sm font-semibold text-pine">{data.fulfillmentHealth}% fulfillment health</div>
          </div>

          <div className="mt-8 flex min-h-64 items-end gap-4">
            {data.monthlyRevenue.map((entry) => (
              <div key={entry.label} className="flex flex-1 flex-col items-center gap-3">
                <div className="flex w-full items-end rounded-t-[1.25rem] bg-sand/70 px-3" style={{ height: `${Math.max(60, (entry.value / maxRevenue) * 220)}px` }}>
                  <div className="w-full rounded-t-[1rem] bg-pine/80 px-2 py-3 text-center text-xs font-semibold text-cloud">
                    {formatCurrency(entry.value)}
                  </div>
                </div>
                <span className="text-sm font-medium text-ink/65">{entry.label}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-[2rem] border border-ink/10 bg-white/75 p-6 shadow-soft sm:p-8">
          <p className="text-sm uppercase tracking-[0.22em] text-clay">Order states</p>
          <h2 className="mt-2 font-display text-3xl text-ink">Fulfillment mix</h2>

          <div className="mt-8 space-y-4">
            {data.statusBreakdown.map((entry) => (
              <div key={entry.label} className="rounded-[1.25rem] bg-cloud p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <CircleDot size={16} className="text-pine" />
                    <span className="text-sm font-semibold text-ink">{entry.label}</span>
                  </div>
                  <span className="text-sm font-semibold text-ink">{entry.value}</span>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <article className="rounded-[2rem] border border-ink/10 bg-white/75 p-6 shadow-soft sm:p-8">
          <p className="text-sm uppercase tracking-[0.22em] text-clay">Category mix</p>
          <h2 className="mt-2 font-display text-3xl text-ink">Catalog distribution</h2>

          <div className="mt-8 space-y-4">
            {data.categoryMix.map((entry) => (
              <div key={entry.label}>
                <div className="flex items-center justify-between text-sm font-medium text-ink/70">
                  <span>{entry.label}</span>
                  <span>{entry.value}</span>
                </div>
                <div className="mt-2 h-3 rounded-full bg-sand/60">
                  <div
                    className="h-full rounded-full bg-pine"
                    style={{ width: `${Math.max(18, (entry.value / maxCategory) * 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-[2rem] border border-ink/10 bg-white/75 p-6 shadow-soft sm:p-8">
          <p className="text-sm uppercase tracking-[0.22em] text-clay">Top products</p>
          <h2 className="mt-2 font-display text-3xl text-ink">Revenue-driving assortment</h2>

          <div className="mt-8 space-y-4">
            {data.topProducts.map((product) => (
              <div key={product.id} className="rounded-[1.25rem] border border-ink/10 bg-cloud p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="font-semibold text-ink">{product.name}</p>
                    <p className="mt-1 text-sm text-ink/62">
                      {product.units} units moved · {product.stock} stock remaining · {product.rating} rating
                    </p>
                  </div>
                  <div className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink">{formatCurrency(product.revenue)}</div>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="mt-8 rounded-[2rem] border border-ink/10 bg-white/75 p-6 shadow-soft sm:p-8">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-pine/10 p-3 text-pine">
            <AlertTriangle size={20} />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-clay">Operational alerts</p>
            <h2 className="mt-2 font-display text-3xl text-ink">What needs attention right now</h2>
          </div>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {data.operationalAlerts.map((alert) => (
            <article
              key={alert.title}
              className={`rounded-[1.5rem] p-5 ${
                alert.tone === 'critical'
                  ? 'bg-[#f7dfd8]'
                  : alert.tone === 'watch'
                    ? 'bg-sand'
                    : 'bg-[#e3eee9]'
              }`}
            >
              <p className="text-sm font-semibold text-ink">{alert.title}</p>
              <p className="mt-3 text-sm leading-7 text-ink/70">{alert.body}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
