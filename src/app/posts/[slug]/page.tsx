import { Metadata } from 'next';
import { notFound } from 'next/navigation';
// Importação do cliente do Supabase. 
import { supabase } from '@/lib/supabase'; 

// 1. CONFIGURAÇÕES GERAIS
const BASE_URL = 'https://blog.rodolfoxborin.com.br';
const SITE_NAME = 'MeuBlog.ai';

// 2. TIPAGEM ESTRUTURADA
interface BlogPost {
  title: string;
  description: string;
  content: string;
  publishedAt: string;
  author: string;
  coverImage: string;
  youtube_id?: string | null;
}

interface Props {
  params: {
    slug: string;
  };
}

// 3. FUNÇÃO DE BUSCA REAL (Supabase)
async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  if (!slug) return null;

  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error || !data) {
    console.error('Erro ao buscar post no Supabase:', error);
    return null;
  }

  return data as BlogPost;
}

// 4. GERAÇÃO DE METADADOS DINÂMICOS (SEO + OPEN GRAPH)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    return {
      title: "Artigo não encontrado",
    };
  }

  const postUrl = `${BASE_URL}/posts/${params.slug}`;

  return {
    title: `${post.title} | ${SITE_NAME}`,
    description: post.description,
    authors: [{ name: post.author || 'Rodolfo Borin' }],
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: postUrl,
      siteName: SITE_NAME,
      locale: "pt_BR",
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author || 'Rodolfo Borin'],
      images: [
        {
          url: post.coverImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.coverImage],
    },
  };
}

// 5. RENDERIZAÇÃO DA PÁGINA
export default async function PostPage({ params }: Props) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound(); 
  }

  // 6. SCHEMA MARKUP JSON-LD
  const jsonLd: Record<string, any> = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.description,
    "image": post.coverImage,
    "datePublished": post.publishedAt,
    "author": {
      "@type": "Person",
      "name": post.author || 'Rodolfo Borin',
      "url": BASE_URL
    },
    "publisher": {
      "@type": "Organization",
      "name": SITE_NAME,
      "logo": {
        "@type": "ImageObject",
        "url": `${BASE_URL}/logo.png`
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${BASE_URL}/posts/${params.slug}`
    }
  };

  if (post.youtube_id) {
    jsonLd.video = {
      "@type": "VideoObject",
      "name": post.title,
      "description": post.description,
      "thumbnailUrl": `https://img.youtube.com/vi/${post.youtube_id}/maxresdefault.jpg`,
      "uploadDate": post.publishedAt,
      "embedUrl": `https://www.youtube-nocookie.com/embed/${post.youtube_id}`
    };
  }

  return (
    <article className="max-w-4xl mx-auto py-8 px-4">
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Título de volta ao tamanho original (text-4xl) */}
      <h1 className="text-4xl font-bold mb-4 leading-tight">{post.title}</h1>
      
      {/* Exibição do Autor com fallback caso a coluna no Supabase esteja vazia */}
      <p className="text-gray-400 text-sm mb-8">
        Por <span className="text-gray-200 font-medium">{post.author || 'Rodolfo Borin'}</span>
      </p>
      
      {/* Player do YouTube */}
      {post.youtube_id && (
        <div className="relative w-full aspect-video my-8 rounded-xl overflow-hidden shadow-lg bg-black">
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${post.youtube_id}`}
            title={post.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
          />
        </div>
      )}

      {/* Texto do conteúdo com regras de espaçamento automático para parágrafos, subtítulos e listas */}
      <div 
        className="prose prose-invert max-w-none text-lg leading-relaxed text-gray-200 [&>p]:mb-6 [&>h2]:mt-10 [&>h2]:mb-4 [&>h2]:text-2xl [&>h2]:font-bold [&>ul]:mb-6 [&>ol]:mb-6" 
        dangerouslySetInnerHTML={{ __html: post.content }} 
      />
    </article>
  );
}