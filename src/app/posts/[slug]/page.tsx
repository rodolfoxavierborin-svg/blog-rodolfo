import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AnalyticsTracker } from '@/components/AnalyticsTracker';
import { ArticleCtaCard } from '@/components/ArticleCtaCard';
import { AuthorBox } from '@/components/AuthorBox';
import { PostThumbnail } from '@/components/PostThumbnail';
import { RelatedPosts } from '@/components/RelatedPosts';
import { prepareArticleContent } from '@/lib/content';
import { detectArticleAudience } from '@/lib/cta';
import { formatPostDate, getPostBySlug, getPublishedPosts } from '@/lib/posts';
import { SITE_NAME, SITE_URL } from '@/lib/site';

export const revalidate = 300;

interface Props {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  if (!post) {
    return {
      title: 'Artigo não encontrado',
      robots: { index: false, follow: false },
    };
  }

  const postUrl = `${SITE_URL}/posts/${post.slug}`;
  const ogImage = post.coverImage || `${SITE_URL}/logo.png`;

  return {
    title: post.seoTitle,
    description: post.seoDescription,
    authors: [{ name: post.authorName, url: `${SITE_URL}/sobre` }],
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      title: post.seoTitle,
      description: post.seoDescription,
      url: postUrl,
      siteName: SITE_NAME,
      locale: 'pt_BR',
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.authorName],
      images: [
        {
          url: ogImage,
          width: 1280,
          height: 720,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seoTitle,
      description: post.seoDescription,
      images: [ogImage],
    },
  };
}

const ARTICLE_PROSE_CLASSES =
  'prose prose-invert max-w-none text-base sm:text-lg leading-relaxed text-gray-200 [&>p]:mb-6 [&>h2]:mt-10 [&>h2]:mb-4 [&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-white [&>h3]:mt-8 [&>h3]:mb-3 [&>h3]:text-xl [&>h3]:font-semibold [&>ul]:mb-6 [&>ul]:list-disc [&>ul]:pl-6 [&>ol]:mb-6 [&>ol]:list-decimal [&>ol]:pl-6 [&_li]:mb-2 [&_a]:text-emerald-400 [&_a]:font-semibold [&_a]:underline hover:[&_a]:text-emerald-300';

export default async function PostPage({ params }: Props) {
  const [post, allPosts] = await Promise.all([
    getPostBySlug(params.slug),
    getPublishedPosts(),
  ]);

  if (!post) {
    notFound();
  }

  const postUrl = `${SITE_URL}/posts/${post.slug}`;
  const audience = detectArticleAudience({
    slug: post.slug,
    category: post.category,
    title: post.title,
  });

  const blogPostingSchema: Record<string, unknown> = {
    '@type': 'BlogPosting',
    '@id': `${postUrl}#article`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': postUrl,
    },
    headline: post.title,
    description: post.seoDescription,
    image: post.coverImage ? [post.coverImage] : [`${SITE_URL}/logo.png`],
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    inLanguage: 'pt-BR',
    articleSection: post.category,
    author: {
      '@type': 'Person',
      name: post.authorName,
      url: `${SITE_URL}/sobre`,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo.png`,
      },
    },
  };

  if (post.youtubeId) {
    blogPostingSchema.video = {
      '@type': 'VideoObject',
      name: post.title,
      description: post.seoDescription,
      thumbnailUrl: [
        post.coverImage || `https://img.youtube.com/vi/${post.youtubeId}/maxresdefault.jpg`,
      ],
      uploadDate: post.publishedAt,
      embedUrl: `https://www.youtube-nocookie.com/embed/${post.youtubeId}`,
      contentUrl: `https://www.youtube.com/watch?v=${post.youtubeId}`,
    };
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      blogPostingSchema,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: post.title,
            item: postUrl,
          },
        ],
      },
    ],
  };

  const { beforeMidHtml, afterMidHtml, hasMidSplit } = prepareArticleContent(post.content);

  return (
    <article className="max-w-3xl mx-auto py-6 sm:py-8 px-2 sm:px-4">
      <AnalyticsTracker
        article={{
          slug: post.slug,
          title: post.title,
          category: post.category,
          audience,
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-xs sm:text-sm text-gray-400 flex flex-wrap items-center gap-2">
        <Link href="/" className="hover:text-white transition-colors">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-purple-400 font-medium">{post.category}</span>
      </nav>

      {/* Cabeçalho do Artigo */}
      <header className="space-y-4">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight whitespace-pre-line">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-400">
          <span>
            Por{' '}
            <Link
              href="/sobre"
              className="text-gray-200 font-medium hover:text-blue-400 transition-colors"
            >
              {post.authorName}
            </Link>
          </span>
          <span aria-hidden="true">•</span>
          <time dateTime={post.publishedAt}>{formatPostDate(post.publishedAt)}</time>
          <span aria-hidden="true">•</span>
          <span>{post.readingTimeMinutes} min de leitura</span>
        </div>
      </header>

      {/* Mídia Principal: Vídeo YouTube ou Capa 16:9 */}
      {post.youtubeId ? (
        <div className="relative w-full aspect-video my-8 rounded-xl overflow-hidden shadow-lg bg-black border border-gray-800">
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${post.youtubeId}`}
            title={post.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </div>
      ) : (
        post.coverImage && (
          <div className="my-8 rounded-xl overflow-hidden shadow-lg border border-gray-800">
            <PostThumbnail
              src={post.coverImage}
              alt={post.title}
              priority
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>
        )
      )}

      {/* Primeira Parte do Conteúdo */}
      <div
        className={ARTICLE_PROSE_CLASSES}
        dangerouslySetInnerHTML={{ __html: beforeMidHtml }}
      />

      {/* CTA BoFu no Meio do Artigo */}
      {hasMidSplit && (
        <ArticleCtaCard
          slug={post.slug}
          title={post.title}
          category={post.category}
          variant="mid"
        />
      )}

      {/* Segunda Parte do Conteúdo */}
      {afterMidHtml && (
        <div
          className={ARTICLE_PROSE_CLASSES}
          dangerouslySetInnerHTML={{ __html: afterMidHtml }}
        />
      )}

      {/* CTA BoFu Principal no Fim do Artigo */}
      <ArticleCtaCard
        slug={post.slug}
        title={post.title}
        category={post.category}
        variant="end"
      />

      {/* Box Discreto de Autor */}
      <AuthorBox slug={post.slug} />

      {/* Linkagem Interna — Artigos Relacionados */}
      <RelatedPosts currentPost={post} allPosts={allPosts} />
    </article>
  );
}