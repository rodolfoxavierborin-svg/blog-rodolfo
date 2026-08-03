import { MetadataRoute } from 'next';
import { createClient } from '@supabase/supabase-js';

// Força o Next.js a consultar o Supabase a cada requisição (sem cache velho)
export const revalidate = 0; 

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Ajustado com N no final
  const baseUrl = 'https://blog.rodolfoxborin.com.br'; 

  // 1. Rota Estática (Home)
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];

  // 2. Busca posts no Supabase
  const { data: posts, error } = await supabase
    .from('posts')
    .select('slug, created_at');

  if (error) {
    console.error('Erro no Supabase ao gerar sitemap:', error);
  }

  // 3. Mapeia as URLs dos posts
  const dynamicRoutes: MetadataRoute.Sitemap = (posts || []).map((post) => ({
    url: `${baseUrl}/posts/${post.slug}`,
    lastModified: new Date(post.created_at || new Date()),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...dynamicRoutes];
}