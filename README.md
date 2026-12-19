# Electrical Engineering Portfolio (GitHub Pages)

A clean, drafting-sheet-inspired Electrical Engineering portfolio built with plain HTML, CSS, and Vanilla JS — zero build step required, works offline or directly on GitHub Pages.

## Quick Customization (Everything Lives in One File)

Open [`data/portfolio.js`](data/portfolio.js) to customize every section of the site:

- **`profile`** — Your name, page title, subtitle, resume PDF link, and whether to show the EE domain filter tabs (`showDomainFilters: true/false`).
- **`hero`** — Your intro paragraph, `"Now building..."` status callout + footnote link, and flagship hardware image.
- **`projects`** — Add, edit, or reorder your projects!
  - Set `featured: true` to display a project in the larger top 3-column row.
  - Set `featured: false` to display it in the 4-column grid underneath.
  - Customize the `specs` array per project (e.g., `EE Focus: Embedded Systems`, `MCU / Bus: STM32F405`, `Tools: KiCad 8 · Oscilloscope`).
  - Add multiple images to `gallery` — clicking any card opens the full detail modal with a thumbnail gallery switcher and shareable URL (`#project/<id>`).
- **`awards` & `certificates`** — Update your honors, competitions, and certifications.
- **`about`** — Update your bio paragraphs, quick-facts table, and lab/personal photo.
- **`contact` & `footer`** — Update your email, GitHub/LinkedIn/Resume links, and copyright.

### Adding a New Project

1. Drop your project photos into `assets/projects/` (`.jpg`, `.png`, `.webp`, or `.svg`).
2. Copy the commented template at the top of `data/portfolio.js` and paste it into the `projects` array.
3. Save and refresh `index.html`.

### Adding Your Resume PDF

1. Put your resume at `assets/resume.pdf`.
2. Update `profile.resumeUrl` and the `Resume` entry in `contact.links` inside `data/portfolio.js` to `"assets/resume.pdf"`.

---

## Preview Locally

You can open `index.html` directly in your browser, or run a quick local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

---

## Deploy to GitHub Pages

### Option A: `https://<username>.github.io/portfolio/`
1. Create a new public GitHub repository named `portfolio`.
2. Inside this folder, run:
   ```bash
   git init
   git add .
   git commit -m "Initial engineering portfolio"
   git branch -M main
   git remote add origin https://github.com/<username>/portfolio.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages → Build and deployment**, set **Source** to **Deploy from a branch**, select **`main` / `/ (root)`**, and click **Save**.

### Option B: Root Domain `https://<username>.github.io/`
Same steps as above, just name the repository `<username>.github.io` instead of `portfolio`.
