/**
 * Cloudflare Worker — Dynamic WhatsApp/Social Open Graph Previews for /2027/
 *
 * Only runs on /2027, /2027/, and /2027/index.html (configured via run_worker_first
 * in wrangler.jsonc). All other static assets are served straight from Cloudflare
 * Workers Static Assets with zero Worker invocations.
 */

const MAX_NAME_LEN = 40;

function cleanSenderName(raw) {
  if (typeof raw !== 'string') return '';
  return raw.replace(/\s+/g, ' ').trim().slice(0, MAX_NAME_LEN);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isCardPage =
      url.pathname === '/2027' ||
      url.pathname === '/2027/' ||
      url.pathname === '/2027/index.html';

    if (!isCardPage) {
      return env.ASSETS.fetch(request);
    }

    // Always fetch the static HTML from /2027/index.html so /2027 works with or without trailing slash
    const assetUrl = new URL('/2027/index.html', url.origin);
    const response = await env.ASSETS.fetch(new Request(assetUrl.toString(), {
      method: 'GET',
      headers: request.headers
    }));

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('text/html')) {
      return response;
    }

    const fromName = cleanSenderName(url.searchParams.get('from'));
    const ogTitle = fromName
      ? `🎁 ${fromName} sent you a special message!`
      : '🎁 Someone sent you a special message!';
    const ogDescription = "Tap to open your card and see what's inside.";
    const ogImage = `${url.origin}/2027/og-2027.jpg?v=3`;
    const canonicalUrl = url.toString();

    const rewriter = new HTMLRewriter()
      .on('title', {
        element(el) {
          el.setInnerContent(`${ogTitle} | The CBC AI Tool`);
        }
      })
      .on('meta[property="og:title"]', {
        element(el) {
          el.setAttribute('content', ogTitle);
        }
      })
      .on('meta[name="twitter:title"]', {
        element(el) {
          el.setAttribute('content', ogTitle);
        }
      })
      .on('meta[property="og:description"]', {
        element(el) {
          el.setAttribute('content', ogDescription);
        }
      })
      .on('meta[name="twitter:description"]', {
        element(el) {
          el.setAttribute('content', ogDescription);
        }
      })
      .on('meta[property="og:url"]', {
        element(el) {
          el.setAttribute('content', canonicalUrl);
        }
      })
      .on('meta[property="og:image"]', {
        element(el) {
          el.setAttribute('content', ogImage);
        }
      })
      .on('meta[property="og:image:secure_url"]', {
        element(el) {
          el.setAttribute('content', ogImage);
        }
      })
      .on('meta[name="twitter:image"]', {
        element(el) {
          el.setAttribute('content', ogImage);
        }
      });

    const transformed = rewriter.transform(response);
    const headers = new Headers(transformed.headers);
    headers.set('Cache-Control', 'public, max-age=60');

    return new Response(transformed.body, {
      status: transformed.status,
      headers
    });
  }
};
