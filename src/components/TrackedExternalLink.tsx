'use client';

import type { ReactNode } from 'react';
import { pushBlogCtaEvent } from './AnalyticsTracker';

interface TrackedExternalLinkProps {
  href: string;
  className?: string;
  ctaLocation: string;
  ctaType: 'primary_funnel' | 'secondary_whatsapp' | 'author_box' | 'home_banner';
  articleSlug?: string;
  children: ReactNode;
}

export function TrackedExternalLink({
  href,
  className,
  ctaLocation,
  ctaType,
  articleSlug,
  children,
}: TrackedExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() =>
        pushBlogCtaEvent({
          ctaLocation,
          ctaType,
          ctaDestination: href,
          articleSlug,
        })
      }
    >
      {children}
    </a>
  );
}
