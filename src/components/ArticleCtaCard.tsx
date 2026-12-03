import { buildArticleCtaLinks, getArticleCtaConfig } from '@/lib/cta';
import { TrackedExternalLink } from './TrackedExternalLink';

interface ArticleCtaCardProps {
  slug: string;
  title: string;
  category: string;
  variant: 'mid' | 'end';
}

export function ArticleCtaCard({
  slug,
  title,
  category,
  variant,
}: ArticleCtaCardProps) {
  const config = getArticleCtaConfig({ slug, category, title });
  const placement = variant === 'mid' ? 'meio' : 'fim';
  const links = buildArticleCtaLinks(config, placement);

  if (variant === 'mid') {
    return (
      <aside
        aria-label="Próximo passo recomendado"
        className="not-prose my-10 rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-gray-900 via-gray-900 to-emerald-950/40 p-6 sm:p-7 shadow-lg"
      >
        <div className="flex flex-col gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              {config.midEyebrow}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
              {config.midTitle}
            </h3>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              {config.midDescription}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <TrackedExternalLink
              href={links.primaryUrl}
              ctaLocation={`article_mid_${config.audience}`}
              ctaType="primary_funnel"
              articleSlug={slug}
              className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-5 py-3 text-sm sm:text-base font-bold text-gray-950 transition-all hover:bg-emerald-400 shadow-md shadow-emerald-500/15"
            >
              {config.midPrimaryLabel} →
            </TrackedExternalLink>

            <TrackedExternalLink
              href={links.whatsappUrl}
              ctaLocation="article_mid_whatsapp"
              ctaType="secondary_whatsapp"
              articleSlug={slug}
              className="text-sm font-medium text-gray-300 underline decoration-gray-600 underline-offset-4 transition-colors hover:text-emerald-300 hover:decoration-emerald-400"
            >
              Ou testar a Lara ao vivo no WhatsApp
            </TrackedExternalLink>
          </div>
        </div>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Chamada para ação Chama Lara"
      className="not-prose mt-12 rounded-2xl border border-emerald-500/35 bg-gradient-to-br from-emerald-950/60 via-gray-900 to-gray-950 p-7 sm:p-9 shadow-2xl"
    >
      <div className="space-y-4">
        <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-400">
          {config.endEyebrow}
        </span>

        <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
          {config.endTitle}
        </h3>

        <p className="text-base text-gray-300 leading-relaxed max-w-2xl">
          {config.endDescription}
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
          <TrackedExternalLink
            href={links.primaryUrl}
            ctaLocation={`article_end_${config.audience}`}
            ctaType="primary_funnel"
            articleSlug={slug}
            className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-6 py-3.5 text-base font-extrabold text-gray-950 transition-all hover:bg-emerald-400 shadow-lg shadow-emerald-500/20"
          >
            {config.endPrimaryLabel} →
          </TrackedExternalLink>

          <TrackedExternalLink
            href={links.whatsappUrl}
            ctaLocation="article_end_whatsapp"
            ctaType="secondary_whatsapp"
            articleSlug={slug}
            className="inline-flex items-center justify-center rounded-xl border border-gray-700 bg-gray-900/80 px-5 py-3.5 text-sm font-semibold text-gray-200 transition-colors hover:border-emerald-500/50 hover:text-emerald-300"
          >
            {config.secondaryWhatsappLabel}
          </TrackedExternalLink>
        </div>
      </div>
    </aside>
  );
}
