import { MetadataRoute } from 'next';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://blog.rodolfoxborin.com.br';

  // 1. Páginas estáticas principais
  const routes = [
    '',
    '/sobre',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  // TODO: Buscar slugs dinâmicos do Supabase no futuro

  return routes;
}