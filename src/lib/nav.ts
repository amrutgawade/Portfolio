'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useSmooth } from './hooks';

export const SECTIONS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'craft', label: 'Craft' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

/** Jump to a home-page section from anywhere on the site. */
export function useGoTo() {
  const pathname = usePathname();
  const router = useRouter();
  const { scrollTo } = useSmooth();
  return (id: string) => {
    if (pathname === '/') scrollTo(`#${id}`);
    else router.push(`/#${id}`);
  };
}

export function useMumbaiTime() {
  const fmt = () =>
    new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date());
  // empty on the server so the static HTML never disagrees with the visitor's clock
  const [t, setT] = useState('');
  useEffect(() => {
    setT(fmt());
    const id = setInterval(() => setT(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return t;
}
