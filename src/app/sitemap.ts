import { MetadataRoute } from 'next';
import { createClient } from '@supabase/supabase-js';

// Inicializa o cliente do Supabase com as variáveis da Vercel
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://blog.rodolfoxborin.com.br';

  // 1. Rota Estática (Página Inicial)
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];

  // 2. Busca os posts no Supabase usando a coluna 'created_at'
  const { data: posts, error } = await supabase
    .from('posts')
    .select('slug, created_at');

  if (error) {
    console.error('Erro ao buscar posts para o sitemap:', error);
  }

  // 3. Mapeia cada artigo publicado para o Sitemap
  const dynamicRoutes: MetadataRoute.Sitemap = (posts || []).map((post) => ({
    url: `${baseUrl}/posts/${post.slug}`,
    lastModified: new Date(post.created_at || new Date()),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...dynamicRoutes];
}