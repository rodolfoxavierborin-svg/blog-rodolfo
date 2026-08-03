import { Metadata } from 'next';
import { notFound } from 'next/navigation'; // CORRIGIDO: importação correta com barra

// 1. CONFIGURAÇÕES GERAIS (Idealmente, BASE_URL viria de process.env.NEXT_PUBLIC_SITE_URL)
const BASE_URL = 'https://blog.rodolfoxborin.com.br';
const SITE_NAME = 'MeuBlog.ai';

// 2. TIPAGEM ESTRUTURADA
interface BlogPost {
  title: string;
  description: string;
  content?: string;
  publishedAt: string;
  author: string;
  coverImage: string;
}

interface Props {
  params: {
    slug: string;
  };
}

// 3. FUNÇÃO DE BUSCA ISOLADA (Pronta para o Supabase)
// O Next.js 14 faz cache automático dessa requisição nativamente no App Router.
async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  // TODO: Substituir pelo cliente do Supabase
  // const { data, error } = await supabase.from('posts').select('*').eq('slug', slug).single();
  // if (error || !data) return null;
  // return data;

  // Mock temporário para o build passar
  if (!slug) return null;

  return {
    title: "O primeiro artigo oficial sobre IA",
    description: "Um resumo curto de 2 linhas sobre o artigo e o impacto no ecossistema moderno.",
    content: "Conteúdo completo do artigo...",
    publishedAt: "2026-07-31T00:00:00.000Z",
    author: "Rodolfo Borin",
    coverImage: `${BASE_URL}/og-image.jpg`,
  };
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
    authors: [{ name: post.author }],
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
      authors: [post.author],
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
    notFound(); // Redireciona para a página 404 customizada
  }

  // 6. SCHEMA MARKUP JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.description,
    "image": post.coverImage,
    "datePublished": post.publishedAt,
    "author": {
      "@type": "Person",
      "name": post.author,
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

  return (
    <article className="max-w-4xl mx-auto py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
      <p className="text-gray-400 text-sm mb-8">
        {post.author} • {new Date(post.publishedAt).toLocaleDateString('pt-BR')}
      </p>
      
      <div className="prose prose-invert max-w-none">
        {post.content}
      </div>
    </article>
  );
}