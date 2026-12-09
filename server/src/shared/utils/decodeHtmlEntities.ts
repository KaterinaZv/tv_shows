import { HTML_ENTITIES } from '../constants';

// "&amp;", "&#39;", "&#x2014;" → "&", "'", "—"
export const decodeHtmlEntities = (text: string) =>
  text
    .replace(/&#(\d+);/g, (_match, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_match, code: string) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&[a-z]+;/gi, (entity) => HTML_ENTITIES[entity.toLowerCase()] ?? entity);
