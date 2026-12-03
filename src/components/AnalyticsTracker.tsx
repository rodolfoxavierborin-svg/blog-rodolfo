'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { META_PIXEL_ID } from '@/lib/site';

type FbqFn = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  push?: (...args: unknown[]) => void;
  loaded?: boolean;
  version?: string;
};

declare global {
  interface Window {
    fbq?: FbqFn;
    _fbq?: FbqFn;
    __blogMetaPixelInitialized?: boolean;
  }
}

export interface ArticleTrackingContext {
  slug: string;
  title: string;
  category: string;
  audience: 'clinicas' | 'negocios';
}

function getDataLayer(): object[] {
  const win = window as unknown as { dataLayer?: object[] };
  if (!Array.isArray(win.dataLayer)) {
    win.dataLayer = [];
  }
  return win.dataLayer;
}

export function pushBlogCtaEvent(payload: {
  ctaLocation: string;
  ctaType: 'primary_funnel' | 'secondary_whatsapp' | 'author_box' | 'home_banner';
  ctaDestination: string;
  articleSlug?: string;
}) {
  if (typeof window === 'undefined') return;
  getDataLayer().push({
    event: 'blog_cta_click',
    cta_location: payload.ctaLocation,
    cta_type: payload.ctaType,
    cta_destination: payload.ctaDestination,
    article_slug: payload.articleSlug || 'home',
  });
}

function ensureMetaPixelLoaded(pixelId: string) {
  if (!pixelId || typeof window === 'undefined') return;

  // Se outro script (ex: GTM) já injetou window.fbq, não sobrescreve nem reinicializa.
  if (!window.fbq) {
    const n: FbqFn = function (...args: unknown[]) {
      if (n.callMethod) {
        n.callMethod(...args);
      } else {
        n.queue?.push(args);
      }
    };
    if (!window._fbq) window._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = '2.0';
    n.queue = [];
    window.fbq = n;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);
  }

  if (!window.__blogMetaPixelInitialized) {
    window.fbq('init', pixelId);
    window.__blogMetaPixelInitialized = true;
  }
}

export function AnalyticsTracker({
  article,
}: {
  article?: ArticleTrackingContext;
}) {
  const pathname = usePathname();
  const lastTrackedKeyRef = useRef<string>('');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const trackingKey = `${pathname}|${article?.slug || 'page'}`;
    if (lastTrackedKeyRef.current === trackingKey) return;
    lastTrackedKeyRef.current = trackingKey;

    const dataLayer = getDataLayer();
    if (article) {
      dataLayer.push({
        event: 'blog_view_content',
        page_type: 'article',
        article_slug: article.slug,
        article_title: article.title,
        article_category: article.category,
        cta_audience: article.audience,
      });
    } else {
      dataLayer.push({
        event: 'blog_page_context',
        page_type: pathname === '/sobre' ? 'about' : 'home',
        page_path: pathname,
      });
    }

    // Disparo direto apenas quando NEXT_PUBLIC_META_PIXEL_ID estiver definido
    // (evita duplicação quando o Pixel estiver configurado dentro do GTM-MQQ8FLFH).
    if (META_PIXEL_ID) {
      ensureMetaPixelLoaded(META_PIXEL_ID);
      if (window.fbq) {
        window.fbq('track', 'PageView');
        if (article) {
          window.fbq('track', 'ViewContent', {
            content_name: article.title,
            content_category: article.category,
            content_ids: [article.slug],
            content_type: 'article',
          });
        }
      }
    }
  }, [pathname, article]);

  return null;
}
