import { useQuery } from '@tanstack/react-query'
import { BadgeIndianRupee, CreditCard, FileClock, FileSpreadsheet, ReceiptText, ShieldCheck, Truck } from 'lucide-react'
import { formatCurrency } from '../data/storefront'
import { fetchDealerPortal } from '../lib/dealerPortal'

function MetricTile({
  label,
  value,
  body,
  icon: Icon,
}: {
  label: string
  value: string
  body: string
  icon: typeof CreditCard
}) {
  return (
    <article className="rounded-[1.5rem] border border-ink/10 bg-white/70 p-5 shadow-soft">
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

export function DealerPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['dealer-portal'],
    queryFn: fetchDealerPortal,
  })

  if (isLoading || !data) {
    return (
      <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="rounded-[2rem] border border-ink/10 bg-white/75 p-8 shadow-soft">
          <p className="text-sm uppercase tracking-[0.24em] text-clay">Dealer portal</p>
          <h1 className="mt-4 font-display text-5xl leading-tight text-ink">Loading dealer analytics...</h1>
        </div>
      </main>
    )
  }

  const creditAvailablePercent = data.profile.creditLimit
    ? Math.round((data.analytics.availableCredit / data.profile.creditLimit) * 100)
    : 0
  const maxLedgerAmount = Math.max(...data.ledgerEntries.map((entry) => Math.abs(entry.amount)), 1)

  return (
    <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      <section className="rounded-[2rem] border border-ink/10 bg-white/75 p-8 shadow-soft">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-clay">Dealer portal</p>
            <h1 className="mt-4 font-display text-5xl leading-tight text-ink">B2B credit, purchase order, and ledger visibility in one workspace.</h1>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-ink/70">
              This view surfaces dealer economics, approval signals, and invoice-style movement so the portfolio demonstrates real distributor and channel-order workflows.
            </p>
          </div>

          <div className="rounded-[1.5rem] bg-ink px-6 py-5 text-cloud">
            <p className="text-xs uppercase tracking-[0.22em] text-cloud/55">Dealer profile</p>
            <p className="mt-3 font-display text-3xl">{data.profile.companyName}</p>
            <p className="mt-2 text-sm text-cloud/70">
              {data.profile.contactName} · {data.profile.dealerCode}
            </p>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <MetricTile
          label="Available credit"
          value={formatCurrency(data.analytics.availableCredit)}
          body="Remaining credit headroom after current purchase order exposure."
          icon={CreditCard}
        />
        <MetricTile
          label="Credit used"
          value={`${data.analytics.creditUsagePercent}%`}
          body="Share of the total approved credit line currently occupied by open dealer obligations."
          icon={BadgeIndianRupee}
        />
        <MetricTile
          label="Pending approvals"
          value={String(data.analytics.pendingApprovals)}
          body="Purchase orders currently blocked by credit or monthly threshold checks."
          icon={FileClock}
        />
        <MetricTile
          label="Average PO value"
          value={formatCurrency(data.analytics.averagePoValue)}
          body="Average purchase order size helps frame channel demand and account quality."
          icon={ReceiptText}
        />
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <article className="rounded-[2rem] border border-ink/10 bg-white/75 p-6 shadow-soft sm:p-8">
          <p className="text-sm uppercase tracking-[0.22em] text-clay">Credit posture</p>
          <h2 className="mt-2 font-display text-3xl text-ink">Capacity and monthly usage</h2>

          <div className="mt-8 space-y-6">
            <div>
              <div className="flex items-center justify-between text-sm font-medium text-ink/70">
                <span>Available credit runway</span>
                <span>{creditAvailablePercent}% free</span>
              </div>
              <div className="mt-2 h-4 rounded-full bg-sand/70">
                <div className="h-full rounded-full bg-pine" style={{ width: `${Math.max(14, creditAvailablePercent)}%` }} />
              </div>
              <p className="mt-3 text-sm text-ink/62">
                Limit {formatCurrency(data.profile.creditLimit)} · Used {formatCurrency(data.profile.creditUsed)}
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between text-sm font-medium text-ink/70">
                <span>Monthly allocation used</span>
                <span>{data.analytics.monthlyUsagePercent}%</span>
              </div>
              <div className="mt-2 h-4 rounded-full bg-sand/70">
                <div className="h-full rounded-full bg-clay" style={{ width: `${Math.max(12, Math.min(100, data.analytics.monthlyUsagePercent))}%` }} />
              </div>
              <p className="mt-3 text-sm text-ink/62">
                Monthly limit {formatCurrency(data.profile.monthlyLimit)} · Product quota {data.profile.productQuota} units
              </p>
            </div>

            <div className="rounded-[1.5rem] bg-cloud p-5">
              <div className="flex items-center gap-3 text-pine">
                <ShieldCheck size={18} />
                <p className="font-semibold text-ink">{data.profile.status}</p>
              </div>
              <p className="mt-3 text-sm leading-7 text-ink/65">
                Dealer account health combines approval readiness, credit room, and ledger movement to give admins a clean operating signal.
              </p>
            </div>
          </div>
        </article>

        <article className="rounded-[2rem] border border-ink/10 bg-white/75 p-6 shadow-soft sm:p-8">
          <p className="text-sm uppercase tracking-[0.22em] text-clay">Purchase orders</p>
          <h2 className="mt-2 font-display text-3xl text-ink">PO history and approvals</h2>

          <div className="mt-8 space-y-4">
            {data.purchaseOrders.map((order) => (
              <div key={order.id} className="rounded-[1.5rem] border border-ink/10 bg-cloud p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-ink/45">{order.poNumber}</p>
                    <h3 className="mt-2 font-display text-2xl text-ink">{order.status}</h3>
                    <p className="mt-2 text-sm text-ink/62">
                      {order.itemCount} line items · Due {new Date(order.dueDate).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                  <div className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink">{formatCurrency(order.totalAmount)}</div>
                </div>
                <p className="mt-4 text-sm leading-7 text-ink/68">{order.approvalReason || 'No approval note recorded.'}</p>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="mt-8 rounded-[2rem] border border-ink/10 bg-white/75 p-6 shadow-soft sm:p-8">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-pine/10 p-3 text-pine">
            <FileSpreadsheet size={20} />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-clay">Ledger</p>
            <h2 className="mt-2 font-display text-3xl text-ink">Credit and reconciliation movement</h2>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-[1.5rem] bg-ink p-5 text-cloud">
            <p className="text-xs uppercase tracking-[0.2em] text-cloud/55">Outstanding balance</p>
            <p className="mt-3 font-display text-5xl">{formatCurrency(data.analytics.outstandingBalance)}</p>
            <p className="mt-3 text-sm leading-7 text-cloud/70">Net ledger exposure after credits and debits. This is the core signal for collections and payment follow-through.</p>
          </div>

          <div className="space-y-4">
            {data.ledgerEntries.map((entry) => (
              <div key={entry.id} className="rounded-[1.5rem] border border-ink/10 bg-cloud p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm font-semibold text-ink">{entry.description}</p>
                    <p className="mt-2 text-sm text-ink/62">{new Date(entry.createdAt).toLocaleDateString('en-IN')}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="h-3 w-24 rounded-full bg-sand/70">
                      <div
                        className={`h-full rounded-full ${entry.type === 'DEBIT' ? 'bg-clay' : 'bg-pine'}`}
                        style={{ width: `${Math.max(16, (Math.abs(entry.amount) / maxLedgerAmount) * 100)}%` }}
                      />
                    </div>
                    <div className="text-right">
                      <p className="text-xs uppercase tracking-[0.18em] text-ink/45">{entry.type}</p>
                      <p className="mt-1 font-semibold text-ink">{formatCurrency(entry.amount)}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-3">
        <article className="rounded-[1.75rem] border border-ink/10 bg-white/75 p-6 shadow-soft">
          <div className="inline-flex rounded-2xl bg-pine/10 p-3 text-pine">
            <Truck size={20} />
          </div>
          <h3 className="mt-5 font-display text-2xl text-ink">Approved order flow</h3>
          <p className="mt-3 text-base leading-7 text-ink/70">
            {data.analytics.approvedOrders} orders are already through approval or fulfillment, showing the B2B buying path is active.
          </p>
        </article>

        <article className="rounded-[1.75rem] border border-ink/10 bg-white/75 p-6 shadow-soft">
          <div className="inline-flex rounded-2xl bg-pine/10 p-3 text-pine">
            <FileClock size={20} />
          </div>
          <h3 className="mt-5 font-display text-2xl text-ink">Approval pressure</h3>
          <p className="mt-3 text-base leading-7 text-ink/70">
            Pending approvals highlight when dealer demand is outrunning credit and monthly thresholds, which is a strong enterprise workflow signal.
          </p>
        </article>

        <article className="rounded-[1.75rem] border border-ink/10 bg-white/75 p-6 shadow-soft">
          <div className="inline-flex rounded-2xl bg-pine/10 p-3 text-pine">
            <ReceiptText size={20} />
          </div>
          <h3 className="mt-5 font-display text-2xl text-ink">Ledger clarity</h3>
          <p className="mt-3 text-base leading-7 text-ink/70">
            Debit and credit movement make this portal read like a real dealer finance workspace, not just a catalog mirror of the storefront.
          </p>
        </article>
      </section>
    </main>
  )
}
