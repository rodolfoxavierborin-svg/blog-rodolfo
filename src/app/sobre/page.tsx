import { Metadata } from 'next';
import Link from 'next/link';
import { AnalyticsTracker } from '@/components/AnalyticsTracker';
import { TrackedExternalLink } from '@/components/TrackedExternalLink';
import {
  CHAMA_LARA_URLS,
  SITE_NAME,
  SITE_URL,
  SOBRE_DESCRIPTION,
  SOBRE_TITLE,
  buildUtmUrl,
} from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: SOBRE_TITLE,
  },
  description: SOBRE_DESCRIPTION,
  alternates: {
    canonical: '/sobre',
  },
  openGraph: {
    title: SOBRE_TITLE,
    description: SOBRE_DESCRIPTION,
    url: `${SITE_URL}/sobre`,
    siteName: SITE_NAME,
    locale: 'pt_BR',
    type: 'profile',
    images: [{ url: '/logo.png', width: 512, height: 512, alt: SITE_NAME }],
  },
  twitter: {
    card: 'summary',
    title: SOBRE_TITLE,
    description: SOBRE_DESCRIPTION,
    images: ['/logo.png'],
  },
};

export default function SobrePage() {
  const laraUrl = buildUtmUrl(CHAMA_LARA_URLS.assistente, {
    campaign: 'pagina_sobre',
    content: 'sobre_cta',
  });

  return (
    <div className="py-8">
      <AnalyticsTracker />
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Título Principal */}
        <header className="space-y-4 border-b border-gray-800 pb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Sobre <span className="text-blue-500">Rodolfo Borin</span>
          </h1>
          <p className="text-lg text-gray-400">
            Autoridade prática em Inteligência Artificial aplicada a WhatsApp, CRM e automação de vendas.
          </p>
        </header>

        {/* Conteúdo Principal */}
        <article className="space-y-6 text-gray-300 leading-relaxed text-base sm:text-lg">
          <p>
            Seja bem-vindo ao meu blog pessoal. Aqui eu documento testes reais, estudos de caso e arquiteturas práticas de Inteligência Artificial aplicada a atendimento, qualificação de leads e vendas pelo WhatsApp.
          </p>

          <p>
            Sou fundador da{' '}
            <TrackedExternalLink
              href={laraUrl}
              ctaLocation="sobre_inline_lara"
              ctaType="author_box"
              articleSlug="sobre"
              className="text-emerald-400 hover:text-emerald-300 font-semibold underline underline-offset-4"
            >
              Chama Lara
            </TrackedExternalLink>
            , plataforma de Agente de IA + CRM Kanban integrada à API Oficial da Meta, criada para resolver na prática o maior gargalo das empresas e clínicas brasileiras: demora no atendimento e perda de leads fora do horário comercial.
          </p>

          <p>
            Em vez de teoria abstrata, cada artigo deste espaço mostra bastidores de implementação, comparação entre chatbots tradicionais e Agentes de IA reais, compreensão de áudios, quebra de objeções e integração com agenda e CRM.
          </p>
        </article>

        {/* Bloco de Ação / Rodapé */}
        <footer className="pt-8 border-t border-gray-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-gray-400">
            Quer acompanhar os próximos estudos de caso ou conhecer a operação na prática?
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm rounded-lg transition-colors"
            >
              Ver Artigos Recentes
            </Link>
            <TrackedExternalLink
              href={laraUrl}
              ctaLocation="sobre_footer_lara"
              ctaType="primary_funnel"
              articleSlug="sobre"
              className="px-5 py-2.5 border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 font-medium text-sm rounded-lg transition-colors"
            >
              Conhecer a Chama Lara
            </TrackedExternalLink>
          </div>
        </footer>
      </div>
    </div>
  );
}