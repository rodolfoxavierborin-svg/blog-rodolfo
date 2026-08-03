import { Metadata } from 'next';
import { notFound } from 'next-navigation';
// Importe seu cliente do Supabase ou função de busca de posts aqui

interface Props {
  params: {
    slug: string;
  };
}

// 1. GERAÇÃO DE METADADOS DINÂMICOS (SEO + OPEN GRAPH)
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = params;
  
  // Buscar os dados do post no Supabase (exemplo de busca)
  // const post = await getPostBySlug(slug);
  
  // Exemplo de dados do post (substitua pela sua busca real no Supabase)
  const post = {
    title: "O primeiro artigo oficial sobre IA",
    description: "Um resumo curto de 2 linhas sobre o artigo e o impacto no ecossistema moderno.",
    publishedAt: "2026-07-31T00:00:00.000Z",
    author: "Rodolfo Borin",
    coverImage: "https://blog.rodolfoxborin.com.br/og-image.jpg", // Imagem de capa
  };

  if (!post) {
    return {
      title: "Artigo não encontrado",
    };
  }

  const url = `https://blog.rodolfoxborin.com.br/posts/${slug}`;

  return {
    title: `${post.title} | Blog Rodolfo Borin`,
    description: post.description,
    authors: [{ name: post.author }],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: url,
      siteName: "MeuBlog.ai",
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

export default async function PostPage({ params }: Props) {
  const { slug } = params;

  // Busca do post para renderizar a página
  const post = {
    title: "O primeiro artigo oficial sobre IA",
    description: "Um resumo curto de 2 linhas sobre o artigo.",
    content: "Conteúdo completo do artigo...",
    publishedAt: "2026-07-31T00:00:00.000Z",
    author: "Rodolfo Borin",
  };

  if (!post) {
    notFound();
  }

  // 2. SCHEMA MARKUP JSON-LD (PARA O GOOGLE ENTENDER O CONTEÚDO)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.description,
    "image": "https://blog.rodolfoxborin.com.br/og-image.jpg",
    "datePublished": post.publishedAt,
    "author": {
      "@type": "Person",
      "name": post.author,
      "url": "https://blog.rodolfoxborin.com.br"
    },
    "publisher": {
      "@type": "Organization",
      "name": "MeuBlog.ai",
      "logo": {
        "@type": "ImageObject",
        "url": "https://blog.rodolfoxborin.com.br/logo.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://blog.rodolfoxborin.com.br/posts/${slug}`
    }
  };

  return (
    <article className="max-w-4xl mx-auto py-8">
      {/* Script do Schema JSON-LD injetado no HTML */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
      <p className="text-gray-400 text-sm mb-8">
        {post.author} • {post.publishedAt}
      </p>
      
      {/* Conteúdo do Post */}
      <div className="prose prose-invert max-w-none">
        {post.content}
      </div>
    </article>
  );
}