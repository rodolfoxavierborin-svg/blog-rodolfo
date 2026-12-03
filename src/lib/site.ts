export const SITE_URL = 'https://blog.rodolfoxborin.com.br';
export const SITE_NAME = 'Rodolfo Borin';
export const SITE_BRAND_LABEL = 'Rodolfo Borin';
export const SITE_TITLE = 'Rodolfo Borin | IA, WhatsApp e CRM na Prática';
export const SITE_DESCRIPTION =
  'Artigos práticos de Rodolfo Borin sobre Agentes de IA no WhatsApp, automação comercial e CRM Kanban para escalar atendimentos e vendas reais.';

export const SOBRE_TITLE = 'Sobre Rodolfo Borin | IA, WhatsApp e CRM';
export const SOBRE_DESCRIPTION =
  'Conheça Rodolfo Borin, especialista em Inteligência Artificial aplicada a negócios, WhatsApp Oficial e CRM, e fundador do SaaS Chama Lara.';

export const AUTHOR_DEFAULT = 'Rodolfo Borin';
export const AUTHOR_ROLE = 'Fundador da Chama Lara • Autoridade prática em IA, WhatsApp e CRM';
export const AUTHOR_BIO =
  'Especialista em Inteligência Artificial aplicada a atendimento e vendas no WhatsApp Oficial, automações comerciais e arquitetura de CRM Kanban.';

export const GTM_ID = 'GTM-MQQ8FLFH';
export const META_PIXEL_ID = (process.env.NEXT_PUBLIC_META_PIXEL_ID || '').trim();

export const CHAMA_LARA_URLS = {
  home: 'https://chamalara.com.br/',
  diagnostico: 'https://chamalara.com.br/diagnostico/',
  assistente: 'https://chamalara.com.br/assistente-virtual-whatsapp/',
} as const;

export const WHATSAPP_NUMBER = '5511916636535';

export function buildUtmUrl(
  baseUrl: string,
  params: {
    campaign: string;
    content?: string;
    medium?: string;
    source?: string;
  }
): string {
  const url = new URL(baseUrl);
  url.searchParams.set('utm_source', params.source || 'blog');
  url.searchParams.set('utm_medium', params.medium || 'organic');
  url.searchParams.set('utm_campaign', params.campaign);
  if (params.content) {
    url.searchParams.set('utm_content', params.content);
  }
  return url.toString();
}

export function buildWhatsappBlogUrl(campaignSlug: string, originLabel: string): string {
  const text = `Olá! Vim pelo blog do Rodolfo Borin (${campaignSlug} - ${originLabel}) e quero testar a Chama Lara no WhatsApp.`;
  const url = new URL(`https://wa.me/${WHATSAPP_NUMBER}`);
  url.searchParams.set('text', text);
  url.searchParams.set('utm_source', 'blog');
  url.searchParams.set('utm_medium', 'organic');
  url.searchParams.set('utm_campaign', campaignSlug);
  url.searchParams.set('utm_content', originLabel);
  return url.toString();
}
