# ZonuLabs Learn website

The public website for ZonuLabs Learn, where people learn to build products like the ones made at
[ZonuLabs](https://labs.societalpro.com). It is a static site built with Angular and hosted on GitHub Pages at
[learn.societalpro.com](https://learn.societalpro.com)...

The learning itself happens on a separate community platform. This site introduces it and links to it.

## Run it

You need Node.js 22.18 or newer.

```bash
npm install
npm start        # http://localhost:4200
npm run build    # writes the finished site to dist/
```

## Settings

Edit `src/site.config.ts`. Everything in it is public, so never add a secret.

| Setting | What it does |
| --- | --- |
| `url` | Address of the site. Also sets the `CNAME`, sitemap and canonical links. |
| `communityUrl` | Where the community buttons go. While empty, they open the contact form. |
| `web3formsKey` | [Web3Forms](https://web3forms.com) access key for the contact form. While empty, the form cannot be sent. |
| `labsUrl`, `linkedinUrl`, `behanceUrl` | Links in the footer and on the About page. |

## Where things are

| Path | Contents |
| --- | --- |
| `src/content.ts` | Projects, tools and FAQ |
| `src/app/pages/` | One component for each page |
| `src/app/shared/`, `src/app/layout/` | Repeated sections, header and footer |
| `src/app/app.routes.ts` | Page addresses, titles and search descriptions |
| `src/styles/_theme.scss` | Theme rules, limited to the classes in use |
| `src/styles/_site.scss` | Styles added for this site |
| `scripts/postbuild.ts` | Adds `404.html`, `CNAME`, `robots.txt` and `sitemap.xml` to the build |

## Publish

Every push to `main` builds and publishes the site through `.github/workflows/deploy.yml`.

First-time setup:

1. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
2. At your DNS provider, add a `CNAME` record for `learn` that points to `<github-user-or-org>.github.io`.
3. Back in **Settings > Pages**, enter the custom domain and turn on **Enforce HTTPS**.

The site expects to run at the root of a domain, so it will not display correctly at
`<user>.github.io/<repository>/`.

To change the domain, update `url` in `src/site.config.ts`, the DNS record and the custom domain setting.

## Copyright

© ZonuLabs. All rights reserved. The design is based on a commercial template, so its styles, images and fonts may not
be reused.
