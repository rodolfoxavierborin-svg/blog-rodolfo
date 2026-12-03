import Link from 'next/link';
import { CHAMA_LARA_URLS, SITE_NAME, buildUtmUrl } from '@/lib/site';
import { TrackedExternalLink } from './TrackedExternalLink';

export function Footer() {
  const laraUrl = buildUtmUrl(CHAMA_LARA_URLS.assistente, {
    campaign: 'footer_brand',
    content: 'footer_link',
  });

  return (
    <footer className="border-t border-gray-800 bg-gray-950 py-8 text-sm text-gray-500">
      <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© 2026 {SITE_NAME} • IA, WhatsApp e CRM na Prática</p>

        <nav aria-label="Links do rodapé" className="flex items-center gap-5 text-xs sm:text-sm">
          <Link href="/" className="hover:text-gray-200 transition-colors">
            Artigos
          </Link>
          <Link href="/sobre" className="hover:text-gray-200 transition-colors">
            Sobre
          </Link>
          <TrackedExternalLink
            href={laraUrl}
            ctaLocation="footer_chama_lara"
            ctaType="home_banner"
            articleSlug="footer"
            className="text-emerald-400/90 hover:text-emerald-300 transition-colors font-medium"
          >
            Chama Lara
          </TrackedExternalLink>
        </nav>
      </div>
    </footer>
  );
}