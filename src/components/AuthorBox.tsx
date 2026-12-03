import Link from 'next/link';
import { AUTHOR_DEFAULT, CHAMA_LARA_URLS, buildUtmUrl } from '@/lib/site';
import { TrackedExternalLink } from './TrackedExternalLink';

export function AuthorBox({ slug }: { slug: string }) {
  const laraUrl = buildUtmUrl(CHAMA_LARA_URLS.assistente, {
    campaign: 'author_box',
    content: `artigo_${slug}`,
  });

  return (
    <section
      aria-label="Sobre o autor"
      className="mt-10 rounded-2xl border border-gray-800 bg-gray-900/50 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5"
    >
      <div
        aria-hidden="true"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-sm font-extrabold text-blue-400"
      >
        RB
      </div>

      <div className="space-y-1.5 flex-1">
        <p className="text-sm font-semibold text-white">
          Criado por {AUTHOR_DEFAULT} — fundador da{' '}
          <TrackedExternalLink
            href={laraUrl}
            ctaLocation="author_box_lara"
            ctaType="author_box"
            articleSlug={slug}
            className="text-emerald-400 hover:text-emerald-300 underline underline-offset-4"
          >
            Chama Lara
          </TrackedExternalLink>
        </p>
        <p className="text-sm text-gray-400 leading-relaxed">
          Autoridade prática em Agentes de IA no WhatsApp Oficial da Meta, automação de atendimento e CRM Kanban para transformar conversas em vendas e agendamentos reais.
        </p>
        <div className="pt-1 flex flex-wrap gap-4 text-xs font-medium">
          <Link
            href="/sobre"
            className="text-blue-400 hover:text-blue-300 transition-colors"
          >
            Conhecer trajetória do autor →
          </Link>
        </div>
      </div>
    </section>
  );
}
