import { decodeHtmlEntities } from './decodeHtmlEntities';

// TVmaze summaries are HTML: keep plain text only, with entities like &amp; decoded
export const stripHtml = (html: string | null) =>
  html
    ? decodeHtmlEntities(html.replace(/<[^>]*>/g, ' '))
        .replace(/\s+/g, ' ')
        .trim()
    : null;
