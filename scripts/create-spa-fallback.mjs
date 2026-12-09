import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const indexPath = resolve('dist/index.html');
const fallbackPath = resolve('dist/404.html');

if (!existsSync(indexPath)) {
  throw new Error('dist/index.html was not found. Run vite build first.');
}

copyFileSync(indexPath, fallbackPath);
console.log('Created dist/404.html for GitHub Pages affiliate routes.');

const baseHtml = readFileSync(indexPath, 'utf-8');

const escapeHtmlAttr = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const applySeo = (html, { lang, locale, title, desc, image, preloadHero }) => {
  const attrTitle = escapeHtmlAttr(title);
  const attrDesc = escapeHtmlAttr(desc);
  let out = html
    .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
    .replace(/<title>.*?<\/title>/, `<title>${attrTitle}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${attrDesc}">`)
    .replace(/<meta property="og:locale" content="[^"]*">/, `<meta property="og:locale" content="${locale}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${attrTitle}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${attrDesc}">`)
    .replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${image}">`)
    .replace(/<meta property="og:image:secure_url" content="[^"]*">/, `<meta property="og:image:secure_url" content="${image}">`)
    .replace(/<meta property="og:image:alt" content="[^"]*">/, `<meta property="og:image:alt" content="${attrTitle}">`)
    .replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${attrTitle}">`)
    .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${attrDesc}">`)
    .replace(/<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${image}">`)
    .replace(/<meta name="twitter:image:alt" content="[^"]*">/, `<meta name="twitter:image:alt" content="${attrTitle}">`)
    .replace(/"screenshot":\s*"[^"]*"/, `"screenshot": "${image}"`)
    .replace(/"description":\s*"[^"]*"/, `"description": "${desc}"`);
  if (preloadHero) {
    out = out.replace(
      /<link rel="preload" as="image" href="\/bd\/screenshots\/v508\/programa\/vice-week\/01_videos\.webp\?[^"]*" fetchpriority="high" \/>/,
      `<link rel="preload" as="image" href="${preloadHero}" fetchpriority="high" />`
    );
  }
  return out;
};

const enHtml = applySeo(baseHtml, {
  lang: 'en',
  locale: 'en_US',
  title: 'Byte Downloader | Download & Edit',
  desc: 'Clip videos and live streams straight into Premiere and After Effects, with a built-in editing, captions, and audio plugin. 4K Upscaling, vocal isolation, and automation running locally on your PC. One-time payment, no monthly fees.',
  image: 'https://jonesbyte.github.io/bd/preview-bd-en-v12.jpg',
  preloadHero: '/bd/screenshots/v508/en/programa/vice-week/01_videos.webp?v=20261201-v511-i18n',
});

const esHtml = applySeo(baseHtml, {
  lang: 'es',
  locale: 'es_ES',
  title: 'Byte Downloader | Descarga y Edita',
  desc: 'Descarga fragmentos de videos y directos directo a Premiere y After Effects, con plugin de corte, subtítulos y audio. Upscaling 4K, separador de voz y automatización en local en tu PC. Pago único, sin mensualidades.',
  image: 'https://jonesbyte.github.io/bd/preview-bd-es-v12.jpg',
  preloadHero: '/bd/screenshots/v508/es/programa/vice-week/01_videos.webp?v=20261201-v511-i18n',
});

const ptPtHtml = applySeo(baseHtml, {
  lang: 'pt-PT',
  locale: 'pt_PT',
  title: 'Byte Downloader | Transfere e Edita',
  desc: 'Transfere excertos de vídeos e lives direto para o Premiere e After Effects, com plugin de corte, legendas e áudio. Upscale 4K, separador de voz e automação a correr localmente no teu PC. Pagamento único, sem mensalidades.',
  image: 'https://jonesbyte.github.io/bd/preview-bd-v12.jpg',
});

const setRouteUrl = (html, canonicalPath, { noindex = false } = {}) => {
  const fullUrl = canonicalPath
    ? `https://jonesbyte.github.io/bd/${canonicalPath}/`
    : 'https://jonesbyte.github.io/bd/';
  let out = html
    .replace(/<link rel="canonical" href="https:\/\/jonesbyte\.github\.io\/bd\/[^"']*">/, `<link rel="canonical" href="${fullUrl}">`)
    .replace(/<meta property="og:url" content="https:\/\/jonesbyte\.github\.io\/bd\/[^"']*">/, `<meta property="og:url" content="${fullUrl}">`)
    .replace(/<meta name="twitter:url" content="https:\/\/jonesbyte\.github\.io\/bd\/[^"']*">/, `<meta name="twitter:url" content="${fullUrl}">`);
  if (noindex && !out.includes('name="robots"')) {
    out = out.replace('<head>', '<head>\n    <meta name="robots" content="noindex, follow" />');
  }
  return out;
};

// 404.html não deve ser indexado como cópia da home
const fallbackHtml = baseHtml.includes('name="robots"')
  ? baseHtml
  : baseHtml.replace('<head>', '<head>\n    <meta name="robots" content="noindex, follow" />');
writeFileSync(fallbackPath, fallbackHtml, 'utf-8');

const routes = [
  // Rotas canônicas indexáveis (presentes nos sitemaps com barra final)
  { name: 'en', html: setRouteUrl(enHtml, 'en') },
  { name: 'es', html: setRouteUrl(esHtml, 'es') },
  { name: 'pt-pt', html: setRouteUrl(ptPtHtml, 'pt-pt') },
  // Aliases de compatibilidade (continuam funcionando, mas com canonical oficial + noindex)
  { name: 'mercadopago', html: setRouteUrl(baseHtml, '', { noindex: true }) },
  { name: 'us', html: setRouteUrl(enHtml, 'en', { noindex: true }) },
  { name: 'en-us', html: setRouteUrl(enHtml, 'en', { noindex: true }) },
  { name: 'pt', html: setRouteUrl(ptPtHtml, 'pt-pt', { noindex: true }) },
  { name: 'pt-br', html: setRouteUrl(baseHtml, '', { noindex: true }) },
];

for (const { name, html } of routes) {
  const dir = resolve(`dist/${name}`);
  mkdirSync(dir, { recursive: true });
  writeFileSync(resolve(`dist/${name}/index.html`), html, 'utf-8');

  console.log(`Created static route /${name}/ with clean canonical & OG tags`);
}
