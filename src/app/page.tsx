import type { Metadata } from 'next';
import Link from 'next/link';
import { AnalyticsTracker } from '@/components/AnalyticsTracker';
import { HomeFunnelBanner } from '@/components/HomeFunnelBanner';
import { PostThumbnail } from '@/components/PostThumbnail';
import { formatPostDate, getPublishedPosts } from '@/lib/posts';
import {
  AUTHOR_DEFAULT,
  CHAMA_LARA_URLS,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from '@/lib/site';

export const revalidate = 300;

export const metadata: Metadata = {
  title: {
    absolute: SITE_TITLE,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/logo.png',
        width: 512,
        height: 512,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/logo.png'],
  },
};

export default async function Home() {
  const allPosts = await getPublishedPosts();
  const featuredPost = allPosts.length > 0 ? allPosts[0] : null;
  const regularPosts = allPosts.length > 1 ? allPosts.slice(1) : [];

  const homeJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: 'pt-BR',
        publisher: {
          '@id': `${SITE_URL}/#person`,
        },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: AUTHOR_DEFAULT,
        url: `${SITE_URL}/sobre`,
        sameAs: [CHAMA_LARA_URLS.home],
        jobTitle: 'Fundador da Chama Lara',
      },
    ],
  };

  return (
    <div className="space-y-12 py-4">
      <AnalyticsTracker />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />

      {/* Cabeçalho da Home */}
      <section className="text-center space-y-3">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-500">
          IA, WhatsApp &amp; CRM na Prática
        </h1>
        <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Artigos, estudos de caso e vídeos de Rodolfo Borin sobre Agentes de IA no WhatsApp, automação comercial e vendas reais.
        </p>
      </section>

      {/* Artigo em Destaque (Hero) */}
      {featuredPost && (
        <section aria-label="Artigo em destaque">
          <Link href={`/posts/${featuredPost.slug}`} className="block">
            <div className="group relative rounded-2xl border border-gray-800 bg-gray-900/60 p-5 sm:p-6 md:p-8 transition-all hover:border-blue-500/50 hover:bg-gray-900/90 shadow-xl overflow-hidden">
              <div className="flex flex-col-reverse md:flex-row md:items-center gap-6 md:gap-8 relative z-10">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-blue-400 font-semibold uppercase tracking-wider mb-4">
                    <span className="bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                      Destaque
                    </span>
                    <span>•</span>
                    <span>{featuredPost.category}</span>
                  </div>

                  <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-100 group-hover:text-blue-400 transition-colors mb-4 whitespace-pre-line leading-snug">
                    {featuredPost.title}
                  </h2>

                  <p className="text-gray-400 leading-relaxed mb-6 text-base md:text-lg">
                    {featuredPost.excerpt}
                  </p>

                  <div className="flex flex-wrap items-center text-sm text-gray-500 gap-3 font-medium">
                    <span>{formatPostDate(featuredPost.publishedAt)}</span>
                    <span>•</span>
                    <span>{featuredPost.authorName}</span>
                    <span>•</span>
                    <span>{featuredPost.readingTimeMinutes} min de leitura</span>
                  </div>
                </div>

                {/* Capa 16:9 sem cortes no desktop e mobile */}
                {featuredPost.coverImage && (
                  <div className="w-full md:w-[44%] flex-shrink-0 rounded-xl overflow-hidden border border-gray-800">
                    <PostThumbnail
                      src={featuredPost.coverImage}
                      alt={featuredPost.title}
                      priority
                      sizes="(max-width: 768px) 100vw, 440px"
                    />
                  </div>
                )}
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* Banner Sutil de Funil */}
      <HomeFunnelBanner />

      {/* Grid de Artigos Recentes */}
      {regularPosts.length > 0 && (
        <section className="space-y-6" aria-label="Artigos recentes">
          <h2 className="text-xl font-bold text-gray-200 border-b border-gray-800 pb-3">
            Artigos Recentes
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {regularPosts.map((post) => (
              <Link key={post.id} href={`/posts/${post.slug}`} className="block h-full">
                <div className="group flex flex-col justify-between h-full rounded-xl border border-gray-800 bg-gray-900/40 overflow-hidden transition-all hover:border-gray-700 hover:bg-gray-900/80">
                  {post.coverImage && (
                    <div className="w-full border-b border-gray-800">
                      <PostThumbnail
                        src={post.coverImage}
                        alt={post.title}
                        sizes="(max-width: 768px) 100vw, 360px"
                      />
                    </div>
                  )}

                  <div className="p-5 flex flex-col flex-grow">
                    <div>
                      <span className="inline-block text-xs font-medium text-purple-400 mb-2 uppercase">
                        {post.category}
                      </span>
                      <h3 className="text-base md:text-lg font-semibold text-gray-200 group-hover:text-blue-400 transition-colors mb-2 whitespace-pre-line leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-sm text-gray-400 line-clamp-3 mb-4 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center text-xs text-gray-500 gap-2 mt-auto pt-4 border-t border-gray-800/60">
                      <span>{formatPostDate(post.publishedAt)}</span>
                      <span>•</span>
                      <span>{post.authorName}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Vazio */}
      {allPosts.length === 0 && (
        <div className="text-center text-gray-500 py-12 border border-dashed border-gray-800 rounded-xl">
          Nenhum artigo publicado no momento.
        </div>
      )}
    </div>
  );
}