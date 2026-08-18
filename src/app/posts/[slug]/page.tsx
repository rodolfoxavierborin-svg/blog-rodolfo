import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { supabase } from '@/lib/supabase'; 

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const BASE_URL = 'https://blog.rodolfoxborin.com.br';
const SITE_NAME = 'MeuBlog.ai';

interface BlogPost {
  title: string;
  description: string;
  content: string;
  publishedAt: string;
  created_at?: string; // Adicionado para mapear corretamente a data do Supabase
  author: string;
  coverImage: string;
  youtube_id?: string | null;
}

interface Props {
  params: {
    slug: string;
  };
}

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

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  if (!post) return { title: "Artigo não encontrado" };

  const postUrl = `${BASE_URL}/posts/${params.slug}`;
  // Blindagem: Se não tiver description, usa o título. Se não tiver publishedAt, usa o created_at do banco.
  const safeDescription = post.description || post.title;
  const safeDate = post.publishedAt || post.created_at || new Date().toISOString();

  return {
    title: `${post.title} | ${SITE_NAME}`,
    description: safeDescription,
    authors: [{ name: post.author || 'Rodolfo Borin' }],
    alternates: { canonical: postUrl },
    openGraph: {
      title: post.title,
      description: safeDescription,
      url: postUrl,
      siteName: SITE_NAME,
      locale: "pt_BR",
      type: "article",
      publishedTime: safeDate,
      authors: [post.author || 'Rodolfo Borin'],
      images: [{ url: post.coverImage, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: safeDescription,
      images: [post.coverImage],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound(); 
  }

  // Blindagem de SEO para Schema.org (Resolve os erros do GSC)
  const safeDescription = post.description || post.title;
  const safeDate = post.publishedAt || post.created_at || new Date().toISOString();

  const jsonLd: Record<string, any> = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": safeDescription,
    "image": post.coverImage,
    "datePublished": safeDate,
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
    }
  };

  if (post.youtube_id) {
    jsonLd.video = {
      "@type": "VideoObject",
      "name": post.title,
      "description": safeDescription, // Corrige o aviso amarelo (description ausente)
      "thumbnailUrl": `https://img.youtube.com/vi/${post.youtube_id}/maxresdefault.jpg`,
      "uploadDate": safeDate, // Corrige o erro crítico vermelho (uploadDate ausente)
      "embedUrl": `https://www.youtube-nocookie.com/embed/${post.youtube_id}`
    };
  }

  // SISTEMA DE SHORTCODES 
  const ctaLaraHtml = `
    <div class="not-prose mt-12 p-8 rounded-2xl bg-gradient-to-r from-emerald-950 to-gray-900 border border-emerald-500/30 text-center shadow-2xl">
      <h3 class="text-2xl font-bold text-white mb-3">
        Quer ver a Chama Lara rodando na prática?
      </h3>
      <p class="text-gray-300 text-base mb-6 max-w-2xl mx-auto">
        Fale diretamente com a nossa inteligência artificial agora mesmo pelo WhatsApp e descubra como automatizar o atendimento da sua empresa.
      </p>
      <a href="https://wa.me/5511916636535?text=Ol%C3%A1!%20Vim%20pelo%20artigo%20do%20blog%20e%20quero%20testar%20a%20Chama%20Lara." target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center bg-emerald-500 hover:bg-emerald-400 !text-black font-extrabold text-lg px-8 py-4 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg shadow-emerald-500/20 !no-underline">
        💬 Chamar a Lara no WhatsApp agora
      </a>
    </div>
  `;

  // Processa a substituição protegendo contra conteúdos nulos
  const finalContent = post.content 
    ? post.content.replace(/\[CTA_LARA\]/g, ctaLaraHtml)
    : '';

  return (
    <article className="max-w-2xl mx-auto py-8 px-4">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

     {/* TÍTULO RESPONSIVO COM QUEBRA DE LINHA SUPORTADA (whitespace-pre-line) */}
      <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-4xl font-bold mb-4 leading-tight whitespace-pre-line">
        {post.title}
      </h1>
      
      <p className="text-gray-400 text-sm mb-8">
        Por <span className="text-gray-200 font-medium">{post.author || 'Rodolfo Borin'}</span>
      </p>
      
      {/* LÓGICA DE MÍDIA: Mostra o vídeo se existir; se não, carrega a capa automaticamente */}
      {post.youtube_id ? (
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
      ) : (
        post.coverImage && (
          <div className="relative w-full aspect-video my-8 rounded-xl overflow-hidden shadow-lg">
            <img 
              src={post.coverImage} 
              alt={post.title} 
              className="object-cover w-full h-full"
            />
          </div>
        )
      )}

      {/* CONTEÚDO PROCESSADO */}
      <div 
        className="prose prose-invert max-w-none text-lg leading-relaxed text-gray-200 [&>p]:mb-6 [&>h2]:mt-10 [&>h2]:mb-4 [&>h2]:text-2xl [&>h2]:font-bold [&>ul]:mb-6 [&>ol]:mb-6 [&_a]:text-emerald-400 [&_a]:font-semibold [&_a]:underline hover:[&_a]:text-emerald-300" 
        dangerouslySetInnerHTML={{ __html: finalContent }} 
      />
    </article>
  );
}