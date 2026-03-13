'use client';

import NavButton from './NavButton';
import { NAV_ITEMS } from '@/lib/constants';

interface NavButtonsProps {
  onTransition?: (rect: DOMRect, href: string) => void;
}

export default function NavButtons({ onTransition }: NavButtonsProps) {
  return (
    <nav className="fixed right-0 top-1/2 z-50 flex -translate-y-1/2 flex-col gap-0">
      {NAV_ITEMS.map((item) => (
        <NavButton
          key={item.label}
          label={item.label}
          href={item.href}
          external={item.external}
          onTransition={onTransition}
        />
      ))}
    </nav>
  );
}
