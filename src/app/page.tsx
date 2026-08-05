import Link from 'next/link';
import { supabase } from '@/lib/supabase';

// Força o Next.js a ser dinâmico e impede erros de build da Vercel
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Home() {
  // 1. Busca os posts. 
  // ATENÇÃO: Estou assumindo que o nome da coluna é 'published'. 
  // Se no seu banco estiver escrito diferente (ex: 'publish'), mude na linha abaixo.
  const { data: posts, error } = await supabase
    .from('posts')
    .select('*')
    .eq('published', true) 
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Erro ao buscar posts:', error);
  }

  const allPosts = posts || [];
  const featuredPost = allPosts.length > 0 ? allPosts[0] : null;
  const regularPosts = allPosts.length > 1 ? allPosts.slice(1) : [];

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
          Tecnologia, IA & Finanças
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Artigos, tutoriais e análises sobre o ecossistema moderno e inteligência artificial.
        </p>
      </section>

      {/* Artigo em Destaque (Hero) */}
      {featuredPost && (
        <section>
          <Link href={`/posts/${featuredPost.slug}`}>
            <div className="group relative rounded-2xl border border-gray-800 bg-gray-900/60 p-6 md:p-8 transition-all hover:border-blue-500/50 hover:bg-gray-900/90 shadow-xl overflow-hidden">
              
              <div className="flex flex-col md:flex-row gap-8 relative z-10">
                <div className="flex-1">
                  <div className="flex items-center gap-3 text-xs text-blue-400 font-semibold uppercase tracking-wider mb-4">
                    <span className="bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                      Destaque
                    </span>
                    <span>•</span>
                    <span>{featuredPost.category || 'Geral'}</span>
                  </div>

                  {/* Título Responsivo para Mobile e Desktop */}
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-100 group-hover:text-blue-400 transition-colors mb-4">
                    {featuredPost.title}
                  </h2>

                  <p className="text-gray-400 leading-relaxed mb-6 text-lg">
                    {/* Prioriza o excerpt. Se não tiver, corta o content */}
                    {featuredPost.excerpt || (featuredPost.content ? featuredPost.content.substring(0, 180) + '...' : '')}
                  </p>

                  <div className="flex items-center text-sm text-gray-500 gap-4 font-medium">
                    <span>{featuredPost.created_at ? formatDate(featuredPost.created_at) : ''}</span>
                    <span>•</span>
                    {/* Puxa o nome do autor dinamicamente */}
                    <span>{featuredPost.author_name || 'Rodolfo Borin'}</span>
                  </div>
                </div>

                {/* Se tiver image_url no banco, exibe a imagem no destaque */}
                {featuredPost.image_url && (
                  <div className="hidden md:block w-1/3 flex-shrink-0">
                    <img 
                      src={featuredPost.image_url} 
                      alt={featuredPost.title} 
                      className="w-full h-48 object-cover rounded-xl border border-gray-800 opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                  </div>
                )}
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
              <Link key={post.id} href={`/posts/${post.slug}`}>
                <div className="group flex flex-col justify-between h-full rounded-xl border border-gray-800 bg-gray-900/40 overflow-hidden transition-all hover:border-gray-700 hover:bg-gray-900/80">
                  
                  {/* Se tiver imagem, mostra no topo do card */}
                  {post.image_url && (
                    <div className="h-40 w-full overflow-hidden border-b border-gray-800">
                      <img 
                        src={post.image_url} 
                        alt={post.title} 
                        className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}

                  <div className="p-5 flex flex-col flex-grow">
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
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Vazio */}
      {allPosts.length === 0 && (
        <div className="text-center text-gray-500 py-12 border border-dashed border-gray-800 rounded-xl">
          Nenhum artigo publicado ainda. Verifique se a coluna "published" está como TRUE no Supabase!
        </div>
      )}
    </div>
  );
}