'use client';

import { useLayoutEffect } from 'react';
import { usePathname } from 'next/navigation';

function applyTheme() {
  try {
    const t = localStorage.getItem('theme');
    const d = t === 'dark' || (t !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', d);
    document.documentElement.style.colorScheme = d ? 'dark' : 'light';
  } catch {}
}

export function ThemeSync() {
  const pathname = usePathname();
  useLayoutEffect(() => {
    applyTheme();
  }, [pathname]);
  return null;
}