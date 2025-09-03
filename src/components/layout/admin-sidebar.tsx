'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  Tag,
  CreditCard,
  Newspaper,
  Store,
  Box,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Logo } from '../logo';

const adminNavLinks = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/products', label: 'Productos', icon: Box },
  { href: '/admin/cards', label: 'Cartas', icon: CreditCard },
  { href: '/admin/categories', label: 'Categorías', icon: Tag },
  { href: '/admin/profile', label: 'Tienda', icon: Store },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-card text-card-foreground border-r hidden md:block">
      <div className="p-4 border-b">
        <Logo />
      </div>
      <nav className="flex flex-col p-4 space-y-2">
        {adminNavLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                isActive && 'bg-muted text-primary font-bold'
              )}
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
