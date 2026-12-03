import { CHAMA_LARA_URLS, buildUtmUrl, buildWhatsappBlogUrl } from '@/lib/site';
import { TrackedExternalLink } from './TrackedExternalLink';

export function HomeFunnelBanner() {
  const assistenteUrl = buildUtmUrl(CHAMA_LARA_URLS.assistente, {
    campaign: 'home_banner',
    content: 'assistente_whatsapp',
  });
  const diagnosticoUrl = buildUtmUrl(CHAMA_LARA_URLS.diagnostico, {
    campaign: 'home_banner',
    content: 'diagnostico_clinicas',
  });
  const whatsappUrl = buildWhatsappBlogUrl('home_banner', 'whatsapp_home');

  return (
    <section
      aria-label="Chama Lara — IA no WhatsApp"
      className="rounded-2xl border border-gray-800 bg-gradient-to-r from-gray-900/90 via-gray-900/75 to-emerald-950/35 p-6 sm:p-7 shadow-lg"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-flex items-center rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-0.5 text-xs font-semibold text-emerald-400">
            Do conteúdo à prática • Chama Lara
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
            Quer aplicar Agentes de IA + CRM no WhatsApp Oficial da sua operação?
          </h2>
          <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
            Conheça a plataforma que eu construí para atender leads 24h, entender áudios, quebrar objeções e organizar seu funil sem menus robóticos.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <TrackedExternalLink
            href={assistenteUrl}
            ctaLocation="home_banner_assistente"
            ctaType="home_banner"
            articleSlug="home"
            className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-gray-950 transition-all hover:bg-emerald-400 shadow-md shadow-emerald-500/15"
          >
            Conhecer a Chama Lara →
          </TrackedExternalLink>

          <TrackedExternalLink
            href={diagnosticoUrl}
            ctaLocation="home_banner_diagnostico"
            ctaType="home_banner"
            articleSlug="home"
            className="inline-flex items-center justify-center rounded-xl border border-gray-700 bg-gray-900 px-4 py-3 text-sm font-semibold text-gray-200 transition-colors hover:border-blue-500/50 hover:text-white"
          >
            Raio-X para Clínicas
          </TrackedExternalLink>

          <TrackedExternalLink
            href={whatsappUrl}
            ctaLocation="home_banner_whatsapp"
            ctaType="secondary_whatsapp"
            articleSlug="home"
            className="text-center text-xs font-medium text-gray-400 underline decoration-gray-700 underline-offset-4 hover:text-emerald-300 px-1 py-1"
          >
            Testar no WhatsApp
          </TrackedExternalLink>
        </div>
      </div>
    </section>
  );
}
