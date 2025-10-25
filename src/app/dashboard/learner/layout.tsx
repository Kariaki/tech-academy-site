'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LayoutDashboard, BookOpen, User, BarChart2 } from 'lucide-react';

const learnerTabs = [
  { value: 'dashboard', label: 'Dashboard', href: '/dashboard/learner', icon: LayoutDashboard },
  { value: 'program', label: 'My Program', href: '/dashboard/learner/program', icon: BookOpen },
  { value: 'profile', label: 'Profile', href: '/dashboard/learner/profile', icon: User },
  { value: 'stats', label: 'Stats', href: '/dashboard/learner/stats', icon: BarChart2 },
];

export default function LearnerDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const currentTab = learnerTabs.find(tab => pathname === tab.href || (tab.href === '/dashboard/learner' && pathname.startsWith('/dashboard/learner') && !learnerTabs.some(t => t.href !== '/dashboard/learner' && pathname.startsWith(t.href))))?.value || 'dashboard';

  return (
    <div className="container mx-auto py-8 px-4">
      <header className="mb-8">
        <h1 className="text-3xl font-headline font-bold text-foreground">Learner Dashboard</h1>
      </header>
      
      <Tabs value={currentTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-6">
          {learnerTabs.map((tab) => (
            <TabsTrigger value={tab.value} key={tab.value} asChild>
              <Link href={tab.href} className="flex items-center justify-center gap-2">
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </Link>
            </TabsTrigger>
          ))}
        </TabsList>
        {children}
      </Tabs>
    </div>
  );
}
