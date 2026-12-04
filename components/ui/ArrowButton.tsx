'use client';

import { ArrowUpRight } from '@phosphor-icons/react';
import Link from 'next/link';
import { cn } from '@/lib/cn';

type Variant = 'dark' | 'light' | 'outline';

interface ArrowButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  external?: boolean;
  className?: string;
}

const variants: Record<Variant, string> = {
  dark: 'bg-ink text-paper hover:bg-ink/85',
  light: 'border border-line bg-paper text-ink hover:border-ink/30',
  outline: 'border border-ink/20 text-ink hover:border-ink',
};

export function ArrowButton({
  children,
  href,
  onClick,
  variant = 'dark',
  external,
  className,
  animated = true,
  internal = false,
}: ArrowButtonProps & { animated?: boolean; internal?: boolean }) {
  const classes = cn(
    'group inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium',
    animated &&
      'transition-[transform,background-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-18px_rgba(10,9,9,0.45)]',
    variants[variant],
    className,
  );

  if (href) {
    if (internal) {
      return (
        <Link href={href} onClick={onClick} className={classes}>
          <span>{children}</span>
          <ArrowUpRight aria-hidden="true" size={16} weight="bold" className={animated ? 'transition-transform duration-200 ease-out group-hover:translate-x-1' : undefined} />
        </Link>
      );
    }

    return (
      <a
        href={href}
        onClick={onClick}
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noreferrer' : undefined}
      >
        <span>{children}</span>
        <ArrowUpRight aria-hidden="true" size={16} weight="bold" className={animated ? 'transition-transform duration-200 ease-out group-hover:translate-x-1' : undefined} />
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" size={16} weight="bold" />
    </button>
  );
}
