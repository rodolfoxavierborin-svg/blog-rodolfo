import { CHAMA_LARA_URLS, buildUtmUrl, buildWhatsappBlogUrl } from './site';

export type CtaAudience = 'clinicas' | 'negocios';

export interface ArticleCtaConfig {
  audience: CtaAudience;
  campaign: string;
  primaryBaseUrl: string;
  midEyebrow: string;
  midTitle: string;
  midDescription: string;
  midPrimaryLabel: string;
  endEyebrow: string;
  endTitle: string;
  endDescription: string;
  endPrimaryLabel: string;
  secondaryWhatsappLabel: string;
}

const CLINIC_PATTERN =
  /clinica|clínica|saude|saúde|paciente|odont|medic|consultorio|consultório|estetica|estética/i;

export function detectArticleAudience(input: {
  slug: string;
  category?: string;
  title?: string;
}): CtaAudience {
  const haystack = `${input.slug} ${input.category || ''} ${input.title || ''}`;
  return CLINIC_PATTERN.test(haystack) ? 'clinicas' : 'negocios';
}

export function getArticleCtaConfig(input: {
  slug: string;
  category?: string;
  title?: string;
}): ArticleCtaConfig {
  const audience = detectArticleAudience(input);
  const campaign = `artigo_${input.slug}`;

  if (audience === 'clinicas') {
    return {
      audience,
      campaign,
      primaryBaseUrl: CHAMA_LARA_URLS.diagnostico,
      midEyebrow: 'Diagnóstico Gratuito • Clínicas',
      midTitle: 'Quantos pacientes sua clínica perde hoje no WhatsApp?',
      midDescription:
        'Faça o Raio-X gratuito e descubra quantos pacientes sua clínica perde no WhatsApp por demora na recepção ou falta de atendimento fora do horário.',
      midPrimaryLabel: 'Fazer Raio-X gratuito da minha clínica',
      endEyebrow: 'Chama Lara • IA para Clínicas no WhatsApp Oficial',
      endTitle: 'Pare de perder agendamentos por demora no WhatsApp',
      endDescription:
        'Faça o Raio-X gratuito e descubra quantos pacientes sua clínica perde no WhatsApp — e veja como a Chama Lara responde áudios, tira dúvidas e agenda consultas 24h.',
      endPrimaryLabel: 'Fazer Raio-X gratuito agora',
      secondaryWhatsappLabel: 'Testar a Lara no WhatsApp',
    };
  }

  return {
    audience,
    campaign,
    primaryBaseUrl: CHAMA_LARA_URLS.assistente,
    midEyebrow: 'Da Teoria para a Operação',
    midTitle: 'Quer transformar seu WhatsApp em um canal de vendas 24h?',
    midDescription:
      'Conheça a Chama Lara: Agente de IA + CRM no WhatsApp Oficial que entende áudios, quebra objeções e organiza cada oportunidade no Kanban.',
    midPrimaryLabel: 'Conhecer a Chama Lara',
    endEyebrow: 'Chama Lara • Agente de IA + CRM Kanban',
    endTitle: 'Coloque uma IA consultiva atendendo e vendendo no seu WhatsApp',
    endDescription:
      'Conheça a Chama Lara: Agente de IA + CRM no WhatsApp Oficial da Meta para atender em segundos, qualificar leads e parar de perder vendas fora do horário.',
    endPrimaryLabel: 'Conhecer a Chama Lara',
    secondaryWhatsappLabel: 'Testar a Lara no WhatsApp',
  };
}

export function buildArticleCtaLinks(config: ArticleCtaConfig, placement: 'meio' | 'fim') {
  return {
    primaryUrl: buildUtmUrl(config.primaryBaseUrl, {
      campaign: config.campaign,
      content: placement,
    }),
    whatsappUrl: buildWhatsappBlogUrl(config.campaign, `whatsapp_${placement}`),
  };
}
