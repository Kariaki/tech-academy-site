'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { Users, BookCopy, Flag, BarChartBig, Settings, BookOpenText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useIsMobile } from '@/hooks/use-mobile';

const adminNavItems = [
  { href: '/dashboard/admin', label: 'Student Management', icon: Users },
  { href: '/dashboard/admin/content-management', label: 'Content Management', icon: BookCopy },
  { href: '/dashboard/admin/reports', label: 'View Reports', icon: Flag },
  { href: '/dashboard/admin/analytics', label: 'Analytics', icon: BarChartBig },
  { href: '/dashboard/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isMobile = useIsMobile();

  return (
    <SidebarProvider defaultOpen={!isMobile}>
      <Sidebar collapsible={isMobile ? "offcanvas" : "icon"} className="border-r">
        <SidebarHeader className="p-4 border-b">
           <Link href="/dashboard/admin" className="flex items-center gap-2 font-headline text-lg font-bold text-primary group-data-[collapsible=icon]:justify-center">
            <BookOpenText className="h-6 w-6 text-accent" />
            <span className="group-data-[collapsible=icon]:hidden">Admin Panel</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {adminNavItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href || (pathname.startsWith(item.href) && item.href !== '/dashboard/admin')}
                  tooltip={{children: item.label, className: "bg-primary text-primary-foreground"}}
                >
                  <Link href={item.href} className="flex items-center gap-3">
                    <item.icon className="h-5 w-5 shrink-0" />
                    <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 py-4">
            <SidebarTrigger className="md:hidden"/>
            <h1 className="text-xl font-semibold text-foreground">
              {adminNavItems.find(item => pathname.startsWith(item.href))?.label || 'Admin Dashboard'}
            </h1>
        </header>
        <main className="container mx-auto p-4 sm:px-6 space-y-6">
            {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
