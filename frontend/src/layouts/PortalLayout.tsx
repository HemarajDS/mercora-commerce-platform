import { Outlet } from 'react-router-dom'
import { Landmark, LayoutDashboard, ShoppingBag, Store } from 'lucide-react'

const navItems = [
  { label: 'Storefront', href: '/', icon: ShoppingBag },
  { label: 'Admin', href: '/admin', icon: LayoutDashboard },
  { label: 'Dealer', href: '/dealer', icon: Store },
]

export function PortalLayout() {
  return (
    <div className="min-h-screen bg-transparent text-ink">
      <header className="sticky top-0 z-20 border-b border-ink/10 bg-cloud/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="/" className="flex items-center gap-3">
            <div className="rounded-full bg-pine p-2 text-cloud">
              <Landmark size={18} />
            </div>
            <div>
              <p className="font-display text-xl font-semibold tracking-tight">CommerceFlow</p>
              <p className="text-xs uppercase tracking-[0.2em] text-ink/55">Unified commerce control room</p>
            </div>
          </a>
          <nav className="hidden gap-2 md:flex">
            {navItems.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                className="flex items-center gap-2 rounded-full border border-ink/10 bg-white/60 px-4 py-2 text-sm font-medium text-ink/80 transition hover:border-pine/25 hover:bg-white"
              >
                <Icon size={16} />
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <Outlet />
    </div>
  )
}
