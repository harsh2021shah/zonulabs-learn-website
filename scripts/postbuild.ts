// Adds the files GitHub Pages and search engines expect. All of them follow `url` in src/site.config.ts.
import { copyFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { siteConfig } from '../src/site.config.ts';

const dist = 'dist';

// GitHub Pages serves /404.html for unknown addresses.
copyFileSync(`${dist}/404/index.html`, `${dist}/404.html`);
rmSync(`${dist}/404`, { recursive: true });

for (const file of ['index.csr.html', 'prerendered-routes.json']) rmSync(`${dist}/${file}`, { force: true });

const pages = readdirSync(dist, { recursive: true, encoding: 'utf8' })
  .filter((file) => /(^|[\\/])index\.html$/.test(file))
  .map((file) => file.replaceAll('\\', '/').replace(/index\.html$/, ''))
  .sort();

writeFileSync(
  `${dist}/sitemap.xml`,
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    pages.map((page) => `  <url><loc>${siteConfig.url}/${page}</loc></url>\n`).join('') +
    `</urlset>\n`,
);
writeFileSync(`${dist}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${siteConfig.url}/sitemap.xml\n`);
writeFileSync(`${dist}/CNAME`, new URL(siteConfig.url).hostname + '\n');

if (!siteConfig.communityUrl) console.warn('Note: communityUrl is empty, so community buttons open the contact form.');
if (!siteConfig.web3formsKey) console.warn('Note: web3formsKey is empty, so the contact form cannot be sent.');
