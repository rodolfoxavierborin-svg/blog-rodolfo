import Link from 'next/link';
import { formatPostDate, type NormalizedPost } from '@/lib/posts';
import { detectArticleAudience } from '@/lib/cta';
import { PostThumbnail } from './PostThumbnail';

interface RelatedPostsProps {
  currentPost: NormalizedPost;
  allPosts: NormalizedPost[];
}

export function RelatedPosts({ currentPost, allPosts }: RelatedPostsProps) {
  const currentAudience = detectArticleAudience({
    slug: currentPost.slug,
    category: currentPost.category,
    title: currentPost.title,
  });

  const candidates = allPosts.filter((p) => p.slug !== currentPost.slug);

  const sorted = [...candidates].sort((a, b) => {
    const aSameAudience =
      detectArticleAudience({ slug: a.slug, category: a.category, title: a.title }) ===
      currentAudience
        ? 1
        : 0;
    const bSameAudience =
      detectArticleAudience({ slug: b.slug, category: b.category, title: b.title }) ===
      currentAudience
        ? 1
        : 0;

    if (aSameAudience !== bSameAudience) {
      return bSameAudience - aSameAudience;
    }

    return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
  });

  const related = sorted.slice(0, 3);
  if (related.length === 0) return null;

  return (
    <section aria-label="Artigos relacionados" className="mt-14 pt-10 border-t border-gray-800 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white">Continue lendo</h2>
        <Link
          href="/"
          className="text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
        >
          Ver todos os artigos →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {related.map((post) => (
          <Link
            key={post.id}
            href={`/posts/${post.slug}`}
            className="group flex flex-col rounded-xl border border-gray-800 bg-gray-900/40 overflow-hidden transition-all hover:border-blue-500/40 hover:bg-gray-900/80"
          >
            {post.coverImage && (
              <div className="border-b border-gray-800">
                <PostThumbnail
                  src={post.coverImage}
                  alt={post.title}
                  sizes="(max-width: 768px) 100vw, 280px"
                />
              </div>
            )}

            <div className="p-4 flex flex-col flex-grow">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-purple-400 mb-1.5">
                {post.category}
              </span>
              <h3 className="text-sm font-semibold text-gray-100 group-hover:text-blue-400 transition-colors leading-snug line-clamp-3 mb-3">
                {post.title}
              </h3>
              <span className="mt-auto text-xs text-gray-500">
                {formatPostDate(post.publishedAt)}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
