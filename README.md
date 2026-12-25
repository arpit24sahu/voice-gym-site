# Voice Gym static site

Plain HTML, CSS and JavaScript. No build step.

## Preview locally

From this folder run:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Change the domain

The placeholder domain is `https://voicegym.app`.

Before deploy, replace every `https://voicegym.app` value with the real domain in:

- `index.html`
- `blog/*.html`
- `sitemap.xml`
- `robots.txt`
- `llms.txt`

Fast command from this folder, after choosing the real domain:

```bash
grep -rl "https://voicegym.app" . | xargs sed -i "s#https://voicegym.app#https://YOUR-DOMAIN#g"
```

On macOS, use `sed -i ''` instead of `sed -i`.

## Connect iOS early access form

The form endpoint is a placeholder. In `index.html` and each blog page footer modal, find:

```html
<form id="earlyForm" data-endpoint="">
```

Set `data-endpoint` to a real form endpoint that accepts JSON POST with `email` and `source`. Until then, submit opens the visitor email app with a message to `hello@voicegym.app`. The page itself collects nothing.

Also replace `hello@voicegym.app` with a monitored inbox before launch.

## Deploy later

GitHub and Vercel are not connected in this local build.

Suggested path when ready:

1. Create a GitHub repo and push this folder.
2. Import the repo in Vercel as a static site.
3. Set the real domain.
4. Run the domain replacement above.
5. Connect the form endpoint.
6. Submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## SEO and LLM files

- Semantic HTML with one main heading per page
- Meta description, canonical, Open Graph and Twitter cards
- JSON LD for SoftwareApplication, FAQPage, Article and BreadcrumbList
- `sitemap.xml`
- `robots.txt`
- `llms.txt` with plain entity facts for AI search tools
