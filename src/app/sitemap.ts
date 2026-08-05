import { MetadataRoute } from 'next';
import { createClient } from '@supabase/supabase-js';

// 1. Força a rota a ser dinâmica para não quebrar a compilação na Vercel
export const dynamic = 'force-dynamic';
export const revalidate = 0; 

const BASE_URL = 'https://blog.rodolfoxborin.com.br'; 

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // 2. Rotas estáticas padrão
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Se por algum motivo as variáveis não existirem no build, retorna só a Home para não travar a Vercel
  if (!supabaseUrl || !supabaseKey) {
    console.warn('Variáveis do Supabase não encontradas durante a geração do sitemap.');
    return staticRoutes;
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseKey);

    // 3. Busca os posts no Supabase
    const { data: posts, error } = await supabase
      .from('posts')
      .select('slug, created_at');

    if (error || !posts) {
      console.error('Erro no Supabase ao gerar sitemap:', error);
      return staticRoutes;
    }

    // 4. Mapeia as URLs dos artigos
    const dynamicRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
      url: `${BASE_URL}/posts/${post.slug}`,
      lastModified: post.created_at ? new Date(post.created_at) : new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    }));

    return [...staticRoutes, ...dynamicRoutes];

  } catch (err) {
    console.error('Erro inesperado na geração do sitemap:', err);
    return staticRoutes;
  }
}