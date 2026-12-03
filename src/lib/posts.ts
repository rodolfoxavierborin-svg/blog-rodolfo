import { cache } from 'react';
import { getSupabaseClient } from './supabase';
import { AUTHOR_DEFAULT } from './site';

export interface PostRecord {
  id: number;
  created_at: string;
  title: string;
  slug: string;
  content: string | null;
  category: string | null;
  published: boolean | null;
  image_url: string | null;
  excerpt: string | null;
  author_name: string | null;
  youtube_id: string | null;
}

export interface NormalizedPost {
  id: number;
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  content: string;
  category: string;
  publishedAt: string;
  authorName: string;
  coverImage: string | null;
  youtubeId: string | null;
  readingTimeMinutes: number;
}

interface SeoOverride {
  seoTitle: string;
  seoDescription: string;
}

const SEO_OVERRIDES: Record<string, SeoOverride> = {
  'agente-de-ia-para-clinicas-whatsapp': {
    seoTitle: 'Agente de IA para Clínicas no WhatsApp (Caso Real)',
    seoDescription:
      'Veja na prática como um Agente de IA no WhatsApp quebrou objeções, respondeu dúvidas e agendou uma consulta real em minutos sem equipe humana.',
  },
  'chatbot-saude-automatizar-atendimento-clinicas-whatsapp': {
    seoTitle: 'Chatbot Saúde: Automatize Sua Clínica no WhatsApp',
    seoDescription:
      'Descubra como um chatbot de IA para saúde atende pacientes 24h no WhatsApp, entende áudios, agenda consultas e reduz faltas na sua clínica.',
  },
  'chatbot-para-clinicas-lotar-agenda-whatsapp-ia': {
    seoTitle: 'Chatbot para Clínicas: Lote a Agenda no WhatsApp',
    seoDescription:
      'Pare de perder pacientes por demora na recepção. Veja como usar IA no WhatsApp para confirmar horários, entender áudios e reduzir o no-show.',
  },
  'ia-no-whatsapp-vs-chatbot-tradicional-qual-vende-mais': {
    seoTitle: 'IA no WhatsApp vs Typebot e Manychat: Qual Vende?',
    seoDescription:
      'Compare chatbots de menu (Typebot e Manychat) com Agentes de IA no WhatsApp que entendem áudios, negociam objeções e fecham vendas 24 horas.',
  },
  'agente-ia-whatsapp-vendas-automaticas': {
    seoTitle: 'Agente de IA para WhatsApp: Vendas no Automático',
    seoDescription:
      'Substitua menus robóticos no WhatsApp por um Agente de IA que responde em 3s, entende áudios, negocia e envia links de pagamento no automático.',
  },
};

function stripHtmlTags(html: string): string {
  return html
    .replace(/\[CTA_LARA\]/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function truncateAtWord(text: string, maxLength: number): string {
  const clean = text.trim();
  if (clean.length <= maxLength) return clean;
  const sliced = clean.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trim()}…`;
}

function computeReadingTimeMinutes(htmlContent: string): number {
  const words = stripHtmlTags(htmlContent).split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.ceil(words / 200));
}

function resolveCoverImage(record: PostRecord): string | null {
  if (record.image_url && record.image_url.trim()) {
    return record.image_url.trim();
  }
  if (record.youtube_id && record.youtube_id.trim()) {
    return `https://img.youtube.com/vi/${record.youtube_id.trim()}/maxresdefault.jpg`;
  }
  return null;
}

function normalizePost(record: PostRecord): NormalizedPost {
  const override = SEO_OVERRIDES[record.slug];
  const rawContent = record.content || '';
  const plainFallback = stripHtmlTags(rawContent);
  const rawExcerpt = (record.excerpt || '').trim();
  const excerpt = rawExcerpt || truncateAtWord(plainFallback || record.title, 160);

  let seoDescription = override?.seoDescription || '';
  if (!seoDescription) {
    if (rawExcerpt && rawExcerpt !== record.title) {
      seoDescription = truncateAtWord(rawExcerpt, 155);
    } else if (plainFallback) {
      seoDescription = truncateAtWord(plainFallback, 155);
    } else {
      seoDescription = `Leia a análise prática de ${AUTHOR_DEFAULT} sobre ${record.title}.`;
    }
  }

  return {
    id: record.id,
    slug: record.slug,
    title: record.title,
    seoTitle: override?.seoTitle || record.title,
    seoDescription,
    excerpt,
    content: rawContent,
    category: (record.category || 'IA & Negócios').trim(),
    publishedAt: record.created_at || new Date().toISOString(),
    authorName: (record.author_name || AUTHOR_DEFAULT).trim(),
    coverImage: resolveCoverImage(record),
    youtubeId: record.youtube_id?.trim() || null,
    readingTimeMinutes: computeReadingTimeMinutes(rawContent),
  };
}

export const getPublishedPosts = cache(async (): Promise<NormalizedPost[]> => {
  const supabase = getSupabaseClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('posts')
    .select(
      'id, created_at, title, slug, content, category, published, image_url, excerpt, author_name, youtube_id'
    )
    .eq('published', true)
    .order('created_at', { ascending: false });

  if (error || !data) {
    console.error('Erro ao buscar posts publicados:', error);
    return [];
  }

  return (data as PostRecord[])
    .filter((row) => Boolean(row.slug && row.title))
    .map(normalizePost);
});

export const getPostBySlug = cache(async (slug: string): Promise<NormalizedPost | null> => {
  if (!slug) return null;
  const supabase = getSupabaseClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('posts')
    .select(
      'id, created_at, title, slug, content, category, published, image_url, excerpt, author_name, youtube_id'
    )
    .eq('slug', slug)
    .eq('published', true)
    .single();

  if (error || !data) {
    if (error && error.code !== 'PGRST116') {
      console.error('Erro ao buscar post por slug:', error);
    }
    return null;
  }

  return normalizePost(data as PostRecord);
});

export function formatPostDate(dateString: string): string {
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return '';
  return parsed.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}
