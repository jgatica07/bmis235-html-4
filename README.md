# BMIS 235 · HTML-4 · Path 2: HTML Study Lab

**Name:** Louie Gatica
**GU username:** jgatica

**Live site:** https://learngithub.com

## What it is

The HTML Study Lab is a learning tool for the HTML-1 to HTML-3 concepts: tags, head vs body, links,
file paths, the stylesheet, and the cascade. You pick a topic (or type one), then choose how to learn it:

- **Listen**: get two ready-to-paste blocks for a NotebookLM Audio Overview: study notes as the source, plus instructions for the hosts.
- **See**: three animations. A link follows a path through a site folder step by step, one stylesheet restyles four pages at once, and the cascade picks the winning CSS rule.
- **Story**: the concept as a short story whose characters are parts of a website (you can rename them and have the story read aloud).
- **Practice**: a quiz, a "fix the broken menu" debugger with a live preview, and a "connect the stylesheet" game where you type the missing `<link>` line.

The examples use a small practice site modeled on my HTML-3 roommates site (`Me.html`, `img/`, `styles.css`).
Progress is saved in your browser.

## Deployment

The site is deployed from this GitHub repository through Cloudflare (Workers & Pages, connected to
`jgatica07/bmis235-html-4`). Every merge into `main` redeploys it automatically.
The Cloudflare URL is https://bmis235-html-4.louiegatica07.workers.dev, and the custom domain is https://learngithub.com.

## What's in this folder

- `index.html`: the HTML Study Lab (opens first when someone visits the site)
- `learn.css`, `learn.js`: the Study Lab's stylesheet and script
- `learn.html`: forwards old links to `index.html`
- `home.html`, `Adrian.html`, `Anselmo.html`, `Me.html`: my HTML-3 roommates site
- `styles.css`: the roommates site's stylesheet
- `img/`: the roommates site's menu images
