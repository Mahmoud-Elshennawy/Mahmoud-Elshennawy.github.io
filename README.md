# Mahmoud Elshennawy — portfolio site

A single-page static portfolio. Plain HTML, CSS and about 40 lines of JavaScript.
No framework, no build step, no trackers, no external requests: the two fonts are
self-hosted in `assets/fonts/`.

```
portfolio/
├── index.html                 the whole page
├── .nojekyll                  tells GitHub Pages to serve files as-is
├── README.md
└── assets/
    ├── styles.css
    ├── main.js                copy-email button + footer year
    ├── favicon.svg
    ├── og-image.png           link preview image (1200×630)
    ├── mahmoud-elshennawy-cv.pdf
    └── fonts/
        ├── Inter-var.woff2        Inter, SIL Open Font License
        └── JetBrainsMono-var.woff2  JetBrains Mono, SIL Open Font License
```

## Page order

1. Hero — name, role, one-line pitch, CV button, `profile.json` panel
2. Proof strip — 150 training hours, 3 certificates, 5 projects and write-ups, graduating 2027
3. About — two paragraphs plus an "At a glance" card
4. Projects — A* pathfinding, ESP32 telemetry node, YOLO object counting
5. Write-ups — ToolShell case study, ZABATHA report
6. Hands-on — "Currently learning" strip, TryHackMe Advent of Cyber 2026, CTF-style exercises
7. Training — three certificate cards
8. Skills — four columns
9. Contact — "What I'm looking for", email, LinkedIn, GitHub, phone, CV

## Preview locally

Open `index.html` in a browser, or serve the folder:

```bash
cd portfolio
python3 -m http.server 8000
# then open http://localhost:8000
```

## Before publishing: fill these placeholders

Six links currently use `href="#"` with the title
"Link to be added before publishing". Replace each with the real URL and add
`target="_blank" rel="noopener"` if the link leaves the site.

| Where | What it needs |
| --- | --- |
| Projects ×3 | repository or demo link for A*, the ESP32 node, the YOLO counter |
| Write-ups ×2 | a link to the ToolShell PDF and to the ZABATHA report |
| Contact | the GitHub profile URL |

The TryHackMe profile is already live: https://tryhackme.com/p/Mahmoudelshennwy
(it appears in the Hands-on card and in the contact links).

Two more things to change once the site has a domain:

3. **Link preview image.** `og:image` and `twitter:image` are relative paths.
   Change both to the full URL, e.g. `https://<username>.github.io/assets/og-image.png`.
4. **Canonical URL.** Optional: add `<link rel="canonical" href="...">` and `og:url`.

## Publishing on GitHub Pages

1. Create a repository. For the address `https://<username>.github.io` the
   repository must be named `<username>.github.io`; any other name gives
   `https://<username>.github.io/<repository>`.
2. Upload the **contents** of this folder to the repository root, so that
   `index.html` sits at the top level (not inside a `portfolio/` folder).
3. In the repository: Settings → Pages → Source: "Deploy from a branch" →
   Branch: `main`, folder `/ (root)` → Save.
4. The first publish takes a minute or two. Re-uploading files updates the site.

All paths are relative, so the site works at a domain root or in a subfolder.

## Content sources

Everything on the page comes from the CV or from his own work: education, the
three certificates, the skills, the languages, the three projects, and the two
written reports. The numbers in the proof strip are countable from the same
sources (150 diploma hours, 3 certificates, 3 projects + 2 write-ups, class of
2027). No metrics, client names or results were invented.

The Hands-on section names TryHackMe Advent of Cyber 2026 and CTF-style
exercises; no platform accounts are claimed beyond that.

## Editing notes

- Colours and spacing are CSS variables at the top of `assets/styles.css`.
  The accent is `--accent: #35d6a4`.
- The page is dark-only on purpose; `color-scheme: dark` is set so form controls
  and scrollbars match.
- The hero panel (`profile.json`) is decorative, marked `aria-hidden`, and the
  same facts appear as text elsewhere on the page.
- The "What I'm looking for" block states: security internship (penetration
  testing or SOC), Cairo or remote, available immediately. Update it there if
  that changes.
