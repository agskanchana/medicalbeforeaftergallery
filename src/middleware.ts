import { defineMiddleware } from 'astro:middleware';

// Poppins has no arrow sign. In the finished page every "→" of a text gets a span, and global.css draws the arrow
// in its place (.arrow-sign). The sign itself stays in the text, so copying, searching and screen readers work as before.
const skipOrText = /(<!--[\s\S]*?-->|<(script|style|title|textarea|svg)\b[\s\S]*?<\/\2>|<(?:"[^"]*"|'[^']*'|[^'">])*>)|→/g;

export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  const html = await response.text();
  return new Response(
    html.replace(skipOrText, (found) => (found === '→' ? '<span class="arrow-sign">→</span>' : found)),
    { status: response.status, headers: response.headers },
  );
});
