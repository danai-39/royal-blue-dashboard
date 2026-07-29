'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  ClipboardList,
  Wallet,
  LogOut,
  Menu,
  X,
} from 'lucide-react'
import { BrandLogo } from '@/components/brand-logo'
import { authClient } from '@/lib/auth-client'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Overview', th: 'ภาพรวม', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Fabrics', th: 'ผ้า / สต็อก', href: '/dashboard/fabrics', icon: Package },
  { name: 'Sales', th: 'การขาย', href: '/dashboard/sales', icon: ShoppingCart },
  {
    name: 'Purchase Orders',
    th: 'ใบสั่งซื้อ',
    href: '/dashboard/purchase-orders',
    icon: ClipboardList,
  },
  { name: 'Expenses', th: 'รายจ่าย', href: '/dashboard/expenses', icon: Wallet },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const handleLogout = async () => {
    await authClient.signOut()
    window.location.href = '/sign-in'
  }

  const Nav = (
    <>
      <div className="px-5 py-6 border-b border-sidebar-border">
        <BrandLogo
          size={36}
          wordmarkClassName="font-display text-[15px] tracking-[0.08em] text-[#7BA3E3]"
        />
        <p className="text-[11px] text-sidebar-foreground/55 mt-1.5 pl-11 tracking-wide">
          Workspace · ฿
        </p>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navigation.map((item) => {
          const Icon = item.icon
          const isActive =
            pathname === item.href ||
            (item.href !== '/dashboard' && pathname.startsWith(item.href))
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors',
                isActive
                  ? 'bg-sidebar-accent text-sidebar-foreground'
                  : 'text-sidebar-foreground/65 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground'
              )}
            >
              <Icon size={18} strokeWidth={1.75} />
              <span className="flex flex-col leading-tight">
                <span className="text-sm font-medium">{item.name}</span>
                <span className="text-[10px] opacity-60">{item.th}</span>
              </span>
            </Link>
          )
        })}
      </nav>

      <div className="p-3 border-t border-sidebar-border">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 text-sidebar-foreground/65 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground rounded-md transition-colors"
        >
          <LogOut size={18} strokeWidth={1.75} />
          <span className="text-sm font-medium">Sign out</span>
        </button>
      </div>
    </>
  )

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-40 shop-btn-ghost bg-card/90 border border-border shadow-sm"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      {open && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-ink/40"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={cn(
          'fixed lg:static inset-y-0 left-0 z-50 w-64 bg-sidebar text-sidebar-foreground flex flex-col min-h-screen transition-transform lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="lg:hidden absolute top-4 right-4 text-sidebar-foreground/70"
          aria-label="Close menu"
        >
          <X size={20} />
        </button>
        {Nav}
      </aside>
    </>
  )
}
