import { Link, NavLink, Outlet } from 'react-router-dom'
import { Landmark, LayoutDashboard, ShoppingBag, ShoppingCart, Store, UserCircle2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

const navItems = [
  { label: 'Home', href: '/', icon: Landmark },
  { label: 'Catalog', href: '/products', icon: ShoppingBag },
  { label: 'Admin', href: '/admin', icon: LayoutDashboard },
  { label: 'Dealer', href: '/dealer', icon: Store },
  { label: 'Account', href: '/account', icon: UserCircle2 },
]

export function PortalLayout() {
  const { itemCount } = useCart()
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-transparent text-ink">
      <header className="sticky top-0 z-20 border-b border-ink/10 bg-cloud/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link to="/" className="flex items-center gap-3">
            <div className="rounded-full bg-pine p-2 text-cloud">
              <Landmark size={18} />
            </div>
            <div>
              <p className="font-display text-xl font-semibold tracking-tight">CommerceFlow</p>
              <p className="text-xs uppercase tracking-[0.2em] text-ink/55">Unified commerce control room</p>
            </div>
          </Link>
          <nav className="hidden items-center gap-2 md:flex">
            {navItems.map(({ label, href, icon: Icon }) => (
              <NavLink
                key={label}
                to={href}
                className={({ isActive }) =>
                  `flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'border-pine/20 bg-pine/10 text-pine'
                      : 'border-ink/10 bg-white/60 text-ink/80 hover:border-pine/25 hover:bg-white'
                  }`
                }
              >
                <Icon size={16} />
                {label}
              </NavLink>
            ))}

            <NavLink
              to="/cart"
              className={({ isActive }) =>
                `relative flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'border-pine/20 bg-pine/10 text-pine'
                    : 'border-ink/10 bg-white/60 text-ink/80 hover:border-pine/25 hover:bg-white'
                }`
              }
            >
              <ShoppingCart size={16} />
              Cart
              {itemCount > 0 ? (
                <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-ink px-2 text-xs font-semibold text-cloud">
                  {itemCount}
                </span>
              ) : null}
            </NavLink>
          </nav>
          <div className="hidden rounded-full border border-ink/10 bg-white/65 px-4 py-2 text-right md:block">
            <p className="text-xs uppercase tracking-[0.18em] text-ink/45">{user.role}</p>
            <p className="text-sm font-semibold text-ink">
              {user.firstName} {user.lastName}
            </p>
          </div>
        </div>
      </header>
      <Outlet />
    </div>
  )
}
