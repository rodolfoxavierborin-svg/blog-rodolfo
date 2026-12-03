export interface SplitArticleHtml {
  beforeMidHtml: string;
  afterMidHtml: string;
  hasMidSplit: boolean;
}

const SHORTCODE_REGEX = /\[CTA_LARA\]/gi;

/**
 * Remove shortcodes legados [CTA_LARA] e divide o HTML do artigo em duas partes
 * de forma editorialmente natural (preferencialmente antes do 2º <h2>, após os
 * primeiros blocos de contexto), sem quebrar tags abertas.
 */
export function prepareArticleContent(rawHtml: string): SplitArticleHtml {
  const cleaned = rawHtml
    .replace(SHORTCODE_REGEX, '')
    .replace(/<p>\s*<\/p>/gi, '')
    .trim();

  if (!cleaned) {
    return {
      beforeMidHtml: '',
      afterMidHtml: '',
      hasMidSplit: false,
    };
  }

  // Encontra as posições de abertura de <h2> (ignorando o índice 0 caso o artigo comece com <h2>)
  const h2Matches: number[] = [];
  const h2Regex = /<h2\b[^>]*>/gi;
  let match: RegExpExecArray | null = null;
  while ((match = h2Regex.exec(cleaned)) !== null) {
    if (match.index > 0) {
      h2Matches.push(match.index);
    }
  }

  if (h2Matches.length >= 2) {
    const splitIndex = h2Matches[1];
    const before = cleaned.slice(0, splitIndex).trim();
    const after = cleaned.slice(splitIndex).trim();
    if (before.length >= 250 && after.length >= 250) {
      return {
        beforeMidHtml: before,
        afterMidHtml: after,
        hasMidSplit: true,
      };
    }
  }

  // Fallback: se só houver 0 ou 1 <h2>, divide após o 3º parágrafo/lista fechado
  const closingBlocks: number[] = [];
  const blockRegex = /<\/(?:p|ul|ol)>/gi;
  while ((match = blockRegex.exec(cleaned)) !== null) {
    closingBlocks.push(match.index + match[0].length);
  }

  if (closingBlocks.length >= 5) {
    const targetIdx = Math.min(2, Math.floor(closingBlocks.length * 0.4));
    const splitIndex = closingBlocks[targetIdx];
    const before = cleaned.slice(0, splitIndex).trim();
    const after = cleaned.slice(splitIndex).trim();
    if (before.length >= 250 && after.length >= 250) {
      return {
        beforeMidHtml: before,
        afterMidHtml: after,
        hasMidSplit: true,
      };
    }
  }

  return {
    beforeMidHtml: cleaned,
    afterMidHtml: '',
    hasMidSplit: false,
  };
}
