import Link from 'next/link';
import { supabase } from '../lib/supabase';

// Força o Next.js a atualizar os dados em tempo real quando você adiciona posts novos
export const revalidate = 0;

export default async function Home() {
  // 1. Busca os posts no Supabase (apenas os publicados, ordenados do mais recente para o mais antigo)
  const { data: posts, error } = await supabase
    .from('posts')
    .select('*')
    .eq('published', true)
    .order('created_at', { ascending: false });

  // --- BLOCO DE DEBUG (OLHAR O TERMINAL DO VS CODE) ---
  console.log('================ DEBUG SUPABASE ================');
  console.log('ERRO:', error);
  console.log('POSTS RETORNADOS:', posts);
  console.log('URL DO SUPABASE:', process.env.NEXT_PUBLIC_SUPABASE_URL);
  console.log('================================================');

  if (error) {
    console.error('Erro ao buscar posts:', error);
  }

  // 2. Garante que temos um array, mesmo que vazio
  const allPosts = posts || [];

  // 3. Separa o post mais recente como Destaque (Hero) e os demais para o Grid
  const featuredPost = allPosts.length > 0 ? allPosts[0] : null;
  const regularPosts = allPosts.length > 1 ? allPosts.slice(1) : [];

  // Função simples para formatar a data vinda do banco
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="space-y-12 py-4">
      {/* Cabeçalho da Home */}
      <section className="text-center space-y-3">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-500">
          Tecnologia, IA & Alta Performance
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Artigos, tutoriais e análises sobre o ecossistema moderno de desenvolvimento de software.
        </p>
      </section>

      {/* Artigo em Destaque (Hero) */}
      {featuredPost && (
        <section>
          {/* AJUSTE AQUI: Adicionado /posts/ antes da slug */}
          <Link href={`/posts/${featuredPost.slug}`}>
            <div className="group relative rounded-2xl border border-gray-800 bg-gray-900/60 p-6 md:p-8 transition-all hover:border-blue-500/50 hover:bg-gray-900/90 shadow-xl">
              <div className="flex items-center gap-3 text-xs text-blue-400 font-semibold uppercase tracking-wider mb-3">
                <span className="bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                  Destaque
                </span>
                <span>•</span>
                <span>{featuredPost.category || 'Geral'}</span>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-gray-100 group-hover:text-blue-400 transition-colors mb-3">
                {featuredPost.title}
              </h2>

              <p className="text-gray-400 leading-relaxed mb-6 max-w-3xl">
                {featuredPost.excerpt || (featuredPost.content ? featuredPost.content.substring(0, 150) + '...' : 'Leia o artigo completo...')}
              </p>

              <div className="flex items-center text-xs text-gray-500 gap-4 font-medium">
                <span>{featuredPost.created_at ? formatDate(featuredPost.created_at) : ''}</span>
                <span>•</span>
                <span>{featuredPost.author_name || 'Rodolfo Borin'}</span>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* Grid de Artigos Secundários */}
      {regularPosts.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-xl font-bold text-gray-200 border-b border-gray-800 pb-3">
            Artigos Recentes
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {regularPosts.map((post) => (
              /* AJUSTE AQUI: Adicionado /posts/ antes da slug */
              <Link key={post.id} href={`/posts/${post.slug}`}>
                <div className="group flex flex-col justify-between h-full rounded-xl border border-gray-800 bg-gray-900/40 p-5 transition-all hover:border-gray-700 hover:bg-gray-900/80">
                  <div>
                    <span className="inline-block text-xs font-medium text-purple-400 mb-2 uppercase">
                      {post.category || 'Geral'}
                    </span>
                    <h3 className="text-lg font-semibold text-gray-200 group-hover:text-blue-400 transition-colors mb-2 line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-gray-400 line-clamp-3 mb-4 leading-relaxed">
                      {post.excerpt || (post.content ? post.content.substring(0, 100) + '...' : '')}
                    </p>
                  </div>

                  <div className="flex items-center text-xs text-gray-500 gap-2 mt-auto pt-4 border-t border-gray-800/60">
                    <span>{post.created_at ? formatDate(post.created_at) : ''}</span>
                    <span>•</span>
                    <span>{post.author_name || 'Rodolfo Borin'}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Mensagem caso não tenha nenhum post no banco */}
      {allPosts.length === 0 && (
        <div className="text-center text-gray-500 py-12 border border-dashed border-gray-800 rounded-xl">
          Nenhum artigo publicado ainda. Crie o primeiro post no Supabase para visualizar aqui!
        </div>
      )}
    </div>
  );
}