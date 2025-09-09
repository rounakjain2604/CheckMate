'use client';

import Link from 'next/link';
import { Button } from './ui/button';
import { CalendarDays, LayoutDashboard, PieChart, RefreshCcw } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { initialSubjects } from '@/lib/data';

export default function Header() {
  const pathname = usePathname();

  const handleResetAll = () => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('attendanceData', JSON.stringify(initialSubjects));
      window.dispatchEvent(new Event('storage'));
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="flex items-center gap-2 mr-auto">
          <Link href="/" className="flex items-center space-x-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 256 256"
              className="h-8 w-8"
            >
              <rect width="256" height="256" rx="60" fill="#3f51b5"></rect>
              <path
                fill="#fff"
                d="M128 17.5l-38.5 78L12.5 104l63 63-22 76.5L128 195l74.5 48.5-22-76.5 63-63-77-8.5z"
              ></path>
              <circle cx="172" cy="172" r="44" fill="#4caf50"></circle>
              <path
                fill="#fff"
                d="M158.8 193.4l-20-20c-1.2-1.2-1.2-3.1 0-4.2l5.8-5.8c1.2-1.2 3.1-1.2 4.2 0l17.1 17.1 36.9-36.9c1.2-1.2 3.1-1.2 4.2 0l5.8 5.8c1.2 1.2 1.2 3.1 0 4.2l-44 44c-1.2 1.1-3.1 1.1-4.2 0z"
              ></path>
            </svg>
            <span className="font-bold font-headline text-lg">CheckMate</span>
          </Link>
          {pathname === '/' && (
            <Button onClick={handleResetAll} variant="ghost" size="icon" className="h-8 w-8">
              <RefreshCcw className="h-4 w-4"/>
              <span className="sr-only">Reset All</span>
            </Button>
          )}
        </div>
        
        <nav className="flex items-center gap-1 text-sm">
            <Link href="/" passHref>
                <Button variant={pathname === '/' ? 'secondary' : 'ghost'} size="sm" className="px-2 sm:px-3">
                    <LayoutDashboard className="h-4 w-4" />
                    <span className="hidden sm:inline-block sm:ml-2">Dashboard</span>
                </Button>
            </Link>
            <Link href="/summary" passHref>
                <Button variant={pathname === '/summary' ? 'secondary' : 'ghost'} size="sm" className="px-2 sm:px-3">
                    <PieChart className="h-4 w-4" />
                    <span className="hidden sm:inline-block sm:ml-2">Summary</span>
                </Button>
            </Link>
            <Link href="/schedules" passHref>
                <Button variant={pathname === '/schedules' ? 'secondary' : 'ghost'} size="sm" className="px-2 sm:px-3">
                    <CalendarDays className="h-4 w-4" />
                    <span className="hidden sm:inline-block sm:ml-2">Schedules</span>
                </Button>
            </Link>
        </nav>
      </div>
    </header>
  );
}
