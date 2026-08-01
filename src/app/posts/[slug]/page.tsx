import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { supabase } from '@/lib/supabase';

interface PostPageProps {
  params: {
    slug: string;
  };
}

// 1. SEO & METADADOS DINÂMICOS
// Altera o título da aba do navegador para o título do artigo e ajusta a descrição no Google
export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { data: post } = await supabase
    .from('posts')
    .select('title, excerpt, content')
    .eq('slug', params.slug)
    .eq('published', true)
    .single();

  if (!post) {
    return {
      title: 'Artigo Não Encontrado',
    };
  }

  const description = post.excerpt || post.content?.substring(0, 160) || '';

  return {
    title: `${post.title} | Blog`,
    description: description,
    openGraph: {
      title: post.title,
      description: description,
      type: 'article',
    },
  };
}

export const revalidate = 0;

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = params;

  // 2. BUSCA O POST NO SUPABASE
  const { data: post, error } = await supabase
    .from('posts')
    .select('*')
    .eq('slug', slug)
    .eq('published', true)
    .single();

  // 3. TRATAMENTO DE 404
  // Se der erro ou o post não existir no banco, redireciona para a tela de Not Found nativa
  if (error || !post) {
    notFound();
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  return (
    <article className="max-w-3xl mx-auto py-8 space-y-8">
      {/* 4. BOTÃO VOLTAR PARA A HOME */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-blue-400 transition-colors group"
      >
        <span className="group-hover:-translate-x-1 transition-transform">←</span>
        <span>Voltar para a página inicial</span>
      </Link>

      {/* Cabeçalho do Artigo */}
      <header className="space-y-4 border-b border-gray-800 pb-8">
        <div className="flex items-center gap-3 text-xs text-purple-400 font-semibold uppercase tracking-wider">
          <span className="bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">
            {post.category || 'Geral'}
          </span>
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-100 leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center text-sm text-gray-500 gap-4 font-medium">
          <span>{post.created_at ? formatDate(post.created_at) : ''}</span>
          <span>•</span>
          <span>{post.author_name || 'Rodolfo Borin'}</span>
        </div>
      </header>

      {/* Conteúdo do Artigo */}
      <div className="prose prose-invert max-w-none text-gray-300 leading-relaxed space-y-6 text-lg">
        {post.content ? (
          post.content.split('\n').map((paragraph: string, index: number) => (
            <p key={index}>{paragraph}</p>
          ))
        ) : (
          <p>Sem conteúdo cadastrado para este artigo.</p>
        )}
      </div>

      {/* Rodapé do Artigo com botão de voltar adicional */}
      <footer className="pt-8 border-t border-gray-800">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-blue-400 hover:underline"
        >
          ← Ler outros artigos
        </Link>
      </footer>
    </article>
  );
}