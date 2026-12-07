# InfoVista Hub - Netlify deploy copy

> **Yeh build Netlify ke liye hai.** Canonical + `sitemap.xml`
> `https://infovista-hub.netlify.app/` par set hain, Google Search Console ka verification
> meta tag sab 32 pages me hai, aur **Adsterra ke saare codes already inserted** hain
> (728x90, 468x60, 300x250, Native Banner, Smart Link, site-wide scripts).
> Deploy: Netlify -> apni site -> **Deploys** tab -> neeche dashed box me **saari files** drag
> karo. `app.netlify.com/drop` use **na** karo.

---

# InfoVista Hub — Your Ideas. Your Stories. Your Pulse.

A complete, production-ready, multi-category blog built with **HTML5, CSS3 and vanilla
JavaScript**. No build step, no framework, no paid library, no database. It runs on GitHub
Pages, Netlify, Cloudflare Pages or any static host, and it is prepared for Adsterra
advertising and Google Search Console.

---

## 1. What is in this folder

```
InfoVista Hub/
├── index.html                  Homepage (hero, trending, latest, categories, popular, newsletter)
├── about.html                  About the publication + editorial policy
├── contact.html                Contact form (front-end only, see §8)
├── privacy-policy.html         Privacy policy (advertising, cookies, local storage)
├── disclaimer.html             Medical / financial / legal disclaimer
├── terms.html                  Terms of use
├── search.html                 Search results page (?q=...)
├── 404.html                    Custom not-found page (GitHub Pages picks it up automatically)
├── robots.txt                  Crawler rules + sitemap location
├── sitemap.xml                 All 32 pages listed
├── README.md                   This file
├── .nojekyll                   Tells GitHub Pages not to run Jekyll
│
├── articles/                   12 article pages, one per category
│   ├── how-the-modern-web-works.html
│   ├── large-language-models-explained.html
│   ├── spaced-repetition-study-method.html
│   ├── why-the-night-sky-is-dark.html
│   ├── how-film-scores-shape-emotion.html
│   ├── digital-minimalism-routine.html
│   ├── sleep-hygiene-basics.html
│   ├── one-page-business-plan.html
│   ├── compound-interest-explained.html
│   ├── everyday-objects-surprising-origins.html
│   ├── slow-travel-planning-guide.html
│   └── creator-economy-explained.html
│
├── categories/                 12 category pages
│   ├── technology.html
│   ├── artificial-intelligence.html
│   ├── education.html
│   ├── science.html
│   ├── entertainment.html
│   ├── lifestyle.html
│   ├── health-and-wellness.html
│   ├── business.html
│   ├── finance-education.html
│   ├── amazing-facts.html
│   ├── travel.html
│   └── trending-stories.html
│
└── assets/
    ├── css/style.css           One stylesheet (~1,100 lines, commented by section)
    ├── js/script.js            All behaviour (search, filters, theme, TOC, ads…)
    ├── js/data.js              Article index used by the in-browser search
    └── images/                 Logo, favicon, 12 article covers, 12 category covers, OG images
```

32 HTML pages, 1 stylesheet, 2 scripts, 52 images, no dependencies.

---

## 2. Before you publish: replace the placeholders

Three placeholders appear across the files. Replace them **before** you upload.

| Placeholder | Where it is | Replace with |
|---|---|---|
| `YOURSITE.com` | `robots.txt`, `sitemap.xml`, every `<link rel="canonical">`, every `og:url` | your real domain, e.g. `infovista.in` |
| `hello@YOURSITE.com` | about, contact, privacy, terms, disclaimer | your real email |
| `@infovista` | `<meta name="twitter:site">` in every page | your X/Twitter handle, or delete the tag |

Fastest way — a find and replace across the whole folder:

* **VS Code:** Ctrl+Shift+H → find `YOURSITE.com` → replace with `yourdomain.com` → "Replace All"
  (make sure "files to include" covers the folder).
* **GitHub web editor:** open each file and use Ctrl+F, or upload your edits as a batch.
* **Command line (macOS/Linux):**
  ```bash
  grep -rl "YOURSITE.com" . | xargs sed -i '' 's/YOURSITE\.com/yourdomain.com/g'   # macOS
  grep -rl "YOURSITE.com" . | xargs sed -i 's/YOURSITE\.com/yourdomain.com/g'      # Linux
  ```

If you host on `https://yourname.github.io/infovista/`, the site URL includes the sub-folder.
The simplest fix is to publish the repository as `yourname.github.io` (so the site sits at the
root) or to use a custom domain — both are covered in §5.

---

## 3. Run the website locally

You only need a browser to *look* at it: double-click `index.html`.
A local server is better, because it matches how the site behaves online (paths, caching,
`?q=` search links).

**Option A — Python (already installed on most computers)**

```bash
cd InfoVista Hub
python3 -m http.server 8000
# then open http://localhost:8000
```

On Windows the command is usually `python -m http.server 8000`.

**Option B — VS Code Live Server**
Install the "Live Server" extension, right-click `index.html`, choose *Open with Live Server*.

**Option C — Node**
```bash
npx serve .
```

Stop the server with Ctrl+C. Do not open the site by double-clicking once you have pasted real
ad code: some ad networks behave differently on `file://`.

---

## 4. Upload the project to GitHub

### 4a. With the GitHub website (no tools needed)

1. Sign in to GitHub → **New repository**.
2. Name it `infovista` (or `yourname.github.io`, see §5) → **Public** → **Create repository**.
3. On the empty repository page click **uploading an existing file**.
4. Drag the **contents** of the `InfoVista Hub` folder (all HTML files, `assets/`, `articles/`,
   `categories/`, `robots.txt`, `sitemap.xml`) into the upload box.
   *Important:* upload the files inside the folder, not the folder itself, so `index.html` sits
   at the top level of the repository.
5. Write a commit message such as "Initial site" → **Commit changes**.
6. Check that `index.html`, `assets/`, `articles/` and `categories/` all appear at the top level.

### 4b. With Git on your computer

```bash
cd InfoVista Hub
git init
git add .
git commit -m "Initial InfoVista Hub site"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/infovista.git
git push -u origin main
```

GitHub will ask for a username and a **personal access token** as the password
(Settings → Developer settings → Personal access tokens → Fine-grained token, "Contents:
read and write" on that repository). Your account password will not work.

---

## 5. Turn on GitHub Pages

1. In the repository: **Settings → Pages**.
2. Under *Build and deployment* → **Source: Deploy from a branch**.
3. **Branch: `main`**, folder **`/ (root)`** → **Save**.
4. Wait 1–3 minutes, then reload the page. The URL appears at the top:
   `https://YOUR-USERNAME.github.io/infovista/`.
5. Open it. If you see the homepage, you are live.

Notes:

* **Sub-folder URL.** If the site lives at `/infovista/`, your canonical URLs must include it
  (`https://yourname.github.io/infovista/...`). The cleanest solution is a repository named
  `YOUR-USERNAME.github.io`, which serves at the root, or a custom domain.
* **Custom domain.** Buy a domain, add a file named `CNAME` (no extension) in the repository
  root containing just your domain, then in **Settings → Pages → Custom domain** enter the same
  domain and tick **Enforce HTTPS**. At your DNS provider add the records GitHub shows you
  (an `A`/`AAAA` set for the apex, or a `CNAME` for `www`). DNS can take a few hours.
* **`.nojekyll`** is included so GitHub serves the files exactly as they are.
* Updating the site = commit new files. Pages rebuilds automatically.

---

## 6. Connect Adsterra advertisements

InfoVista Hub ships with **six clearly marked ad slots and no ad code**. Nothing fake is included:
you paste your own Adsterra code, from your own publisher account.

### 6a. How to get the code from your Adsterra dashboard

1. Sign in at <https://publishers.adsterra.com>.
2. Add your website (**Websites → Add website**) and complete the review. Adsterra reviews the
   site before approving it — this can take some time, and approval is not guaranteed.
3. Open **Websites → your website → Add new placement** (or *Placements → Create*).
4. Choose a format. For a blog like this one, these work well:

   | Format | Typical size | Best slot in InfoVista Hub |
   |---|---|---|
   | Banner 728×90 | leaderboard | header, homepage banner, footer, between articles |
   | Banner 300×250 / 336×280 | medium rectangle | sidebar, in-article |
   | Banner 320×50 | mobile banner | optional, mobile-only slot |
   | Native Banner | flexible | in-article, sidebar |
   | Social Bar | site-wide script | add once, before `</body>` in every page |
   | Popunder / In-Page Push | site-wide script | optional; these are intrusive — see §6e |

5. Copy the code Adsterra gives you. A banner code is normally a `<script>` snippet plus a
   container `<div>`/`<ins>`; a Native Banner code is a container plus a script with your key.
   **Use it exactly as supplied** — do not edit, minify or "fix" it.
6. Keep the placement name (e.g. "728x90 – header") in your dashboard so you can tell which
   slot earns what in the reports.

### 6a-2. What is already inserted in this build

Your Adsterra codes are already live in the HTML, so you do not need to paste anything for
these two:

* **Native Banner** (`bicea.org/21/3e0b4bf2...`) — inserted once per page in:
  * `index.html` -> slot `ad-home-banner`
  * all 12 files in `articles/` -> slot `ad-inarticle`
* **Banner 728x90** (`cff8852a...`) — homepage header slot, and the
  "between articles" slot on every article page.
* **Banner 468x60** (`526f7bcc...`) — footer slot on every page.
* **Banner 300x250** (`34e18d4f...`) — sidebar slot on every page that has a sidebar.
* **Site-wide scripts** (`afders.org/1/...` and `bicea.org/14/...`) — loaded once per page,
  just before `</body>`. These are the Social Bar / In-Page Push style formats.
  To switch them off, delete those two `<script>` lines in any page (or in `build.py`,
  `SITEWIDE_ADS`).
* **Not placed yet:** 160x300, 160x600 and 320x50. The sidebar is 340px wide and the layout
  has no mobile-only slot, so those sizes have nowhere sensible to go. Ask if you want a
  dedicated skyscraper or mobile slot added.
* **Smart Link** (`arwf.org/4/99000c6b...`) — sidebar widget on every page that has a sidebar,
  clearly labelled "Advertisement / Sponsored", `rel="nofollow sponsored noopener"`,
  opens in a new tab.

To change or remove them, search the HTML for `bicea.org` or `arwf.org`.

### 6b. Where to paste each code

Every ad slot in the HTML looks like this (this one is the header banner in `index.html`):

```html
<!-- ======================= AD SLOT: Header banner (728x90) =======================
     HOW TO USE: paste your Adsterra code between the two markers below ...
     ===================== END OF AD SLOT COMMENT =================== -->
      <div class="ad-slot ad-728" id="ad-header" data-ad-slot="ad-header">
        <span class="ad-label">Advertisement</span>
        <!-- PASTE YOUR ADSTERRA CODE BELOW THIS LINE -->
        <!-- PASTE YOUR ADSTERRA CODE ABOVE THIS LINE -->
      </div>
      <!-- ==================== END AD SLOT ==================== -->
```

Paste your snippet **between the two "PASTE YOUR ADSTERRA CODE" comments**, inside that `<div>`.

| Slot `id` | Appears on | Recommended size |
|---|---|---|
| `ad-header` | `index.html` only, above the hero | 728×90 |
| `ad-home-banner` | `index.html`, between "Latest articles" and "Categories" | 728×90 |
| `ad-sidebar` | every page with a sidebar (home, articles, categories) | 300×250 |
| `ad-inarticle` | every article, after the second section | 300×250 / 336×280 / native |
| `ad-between` | every article, below "Related articles" | 728×90 |
| `ad-footer` | every page, above the footer bottom bar | 728×90 |

Because this is a static site with no templating engine, a slot has to be filled in **each file
where it appears**:

* `ad-header`, `ad-home-banner` → `index.html` (2 places).
* `ad-sidebar` + `ad-footer` → `index.html`, all 12 files in `articles/`, all 12 in `categories/`.
* `ad-inarticle`, `ad-between`, `ad-sidebar`, `ad-footer` → each file in `articles/`.

Practical workflow:

1. Put the same 300×250 code in every `ad-sidebar` (search the folder for `ad-sidebar`).
2. Put the same 728×90 code in every `ad-footer`.
3. Give each article's in-article slot its own placement name if you want per-article reporting.

A quick way to check you did not miss one:

```bash
grep -rl "PASTE YOUR ADSTERRA CODE BELOW THIS LINE" .   # lists files still without ad code
grep -c "class=\"ad-slot" articles/*.html               # should be 4 per article
```

If you would rather not edit 32 files by hand, the honest options are: (a) use a static site
generator or a server-side include later, or (b) paste the code only in the slots you care about
— the site works with any number of slots filled.

### 6c. What happens when a slot is empty or blocked

* An empty slot renders **nothing**: no dashed box, no gap, no placeholder text. The "Advertisement"
  label is only shown once a creative actually loads (`script.js` checks after load).
* If a visitor uses an ad blocker, the slot stays collapsed and the article reads normally.
* No site feature depends on an ad loading. Navigation, search, theme and reading all work
  without any ad code at all.

### 6d. `ads.txt`

Some networks ask for an `ads.txt` file at your domain root to prove you own the inventory.
Adsterra shows the exact line to use in your publisher dashboard (**Sites → ads.txt** or
*Account → ads.txt*). Create a file named `ads.txt` in the repository root and paste the line
exactly as Adsterra gives it. Do not invent the line — an incorrect `ads.txt` can block demand.

### 6e. Publisher rules that keep your account safe

Read Adsterra's current terms yourself; these are the rules that most often cause problems:

* **Never click your own ads**, and never ask friends or family to click them. Invalid traffic is
  the fastest way to lose an account.
* **No incentives.** Do not write "click the ad to support us", do not put arrows pointing at an
  ad, do not place ads next to buttons that look like site controls.
* **No deceptive placement.** Do not disguise an ad as navigation, an article image or a download
  button. Keep the "Advertisement" label visible (it is automatic in this template).
* **Do not modify the ad code**, and do not load the same placement twice on one page.
* **Keep ad density sane.** Six slots is already generous; adding many more hurts both user
  experience and Core Web Vitals.
* **Content rules.** No adult, hateful, pirated, weapons or drug content, no fake news, no
  misleading medical or financial claims. This template's articles are written to stay clear of
  those areas.
* **Privacy.** Your privacy policy must disclose third-party advertising and cookies — the
  included `privacy-policy.html` does this; keep it accurate if you add networks.
* **Popunder, Social Bar and In-Page Push** are more intrusive. They are allowed by many
  networks but can hurt SEO signals and reader trust. If you use them, load the script once,
  near `</body>`, and consider turning them off on article pages.
* **No earnings promises.** Ad income depends on traffic, geography, niche and season. Nothing in
  this project guarantees any amount, and Adsterra approval is decided by Adsterra, not by this
  template.

---

## 7. Google Search Console

1. Go to <https://search.google.com/search-console> and sign in with your Google account.
2. **Add property** → choose **URL prefix** and enter your full URL
   (`https://yourdomain.com/`), or **Domain** if you own the DNS.
3. Verify:
   * **HTML file** — download the file Google gives you, put it in the repository root, push,
     then click *Verify*. (Easiest on GitHub Pages.)
   * **HTML tag** — paste the `<meta name="google-site-verification" ...>` tag into the `<head>`
     of `index.html` only, push, then verify.
   * **DNS** — add the TXT record Google shows you (needed for a Domain property).
4. **Sitemaps** → enter `sitemap.xml` → **Submit**. The full URL becomes
   `https://yourdomain.com/sitemap.xml`; make sure `robots.txt` also points at it.
5. **URL Inspection** → paste a page URL → *Request indexing* for your most important pages
   (home, a few articles). This is a request, not a guarantee.
6. Come back after a few days. **Pages** shows what is indexed; **Performance** shows queries and
   impressions once you have any.

Practical notes:

* Indexing is not instant and is never guaranteed. New sites can take days to weeks.
* Make sure every canonical URL matches your live domain exactly — a mismatch is the most common
  reason pages do not get indexed.
* `404.html` is intentionally `noindex, follow`.
* Do not submit the same content under two URLs (with and without `www`, for example). Pick one
  and redirect the other at your host or DNS.

---

## 8. What is front-end only (and how to finish it)

Being honest about the limits of a static site:

| Feature | Status | How to make it real |
|---|---|---|
| Search | **Works** — runs in the browser over `assets/js/data.js` | Nothing needed. Add an article to `data.js` to include it. |
| Category filter, Load more | **Works** — pure JavaScript | — |
| Dark / light mode | **Works** — saved in `localStorage`, respects the OS setting | — |
| Reading progress, TOC highlight, back-to-top, share buttons | **Works** | — |
| Newsletter form | **Demo only** — validates the email, then says so | Connect [Buttondown](https://buttondown.com), [Mailchimp](https://mailchimp.com), [ConvertKit](https://convertkit.com) or Netlify Forms; replace the `<form>` with their embed or post to their endpoint. |
| Contact form | **Demo only** — validates, then says so | Use [Formspree](https://formspree.io), [Netlify Forms](https://docs.netlify.com/forms/setup/) or a Google Form; set `action="https://formspree.io/f/xxxx"` and `method="POST"` on the form. |
| Comments | Not included | Use Disqus, Giscus (GitHub Discussions) or Utterances. |
| Analytics | Not included | Add Plausible, GoatCounter or GA4, then update the privacy policy. |

Nothing pretends to work: the newsletter and contact forms explicitly tell the visitor that no
server is connected yet.

---

## 9. How to add a new article

1. Copy an existing file, e.g.
   `articles/compound-interest-explained.html` → `articles/your-new-slug.html`.
2. In the copy, change:
   * `<title>`, `<meta name="description">`, `<link rel="canonical">`, the Open Graph and Twitter
     tags (`og:title`, `og:description`, `og:url`, `og:image`, `twitter:*`).
   * The two `<script type="application/ld+json">` blocks (BlogPosting and BreadcrumbList).
   * The `<h1>`, the lede paragraph, the date, the reading time and the cover image.
   * The article body inside `<div class="prose prose--lead">` and the second
     `<div class="prose">`, and the table-of-contents list.
3. Add a 1200×675 cover image to `assets/images/` (JPG or WebP) and point `src`/`srcset` at it.
4. Link it from a category page (`categories/….html`) and from `index.html` if it should appear
   in "Latest articles" (copy a `<article class="card">` block and change the title, image,
   date, category and link).
5. Add an entry to `assets/js/data.js` so it shows up in search:
   ```js
   { "s": "articles/your-new-slug.html", "t": "Title", "e": "Short summary",
     "c": "technology", "cn": "Technology", "d": "6 December 2026", "r": 4,
     "i": "assets/images/your-cover-640.jpg", "tags": ["tag1","tag2"] }
   ```
6. Add the URL to `sitemap.xml`:
   ```xml
   <url><loc>https://yourdomain.com/articles/your-new-slug.html</loc>
     <lastmod>2026-12-06</lastmod><changefreq>monthly</changefreq><priority>0.9</priority></url>
   ```
7. Commit, push, and request indexing in Search Console.

---

## 10. SEO checklist already implemented

* Unique `<title>` and meta description on every page (≤ 60 / ≤ 158 characters).
* Absolute canonical URL on every page.
* Semantic HTML5: `header`, `nav`, `main`, `article`, `section`, `aside`, `footer`, `figure`,
  `time`, `breadcrumb` nav.
* One `<h1>` per page, then a strict `h2` → `h3` hierarchy.
* Open Graph + Twitter Card metadata, with a 1200×630 preview image per page.
* JSON-LD structured data: `Organization`, `WebSite` + `SearchAction` (home),
  `BlogPosting` + `BreadcrumbList` (articles), `CollectionPage` (categories).
* `sitemap.xml` (32 URLs) and `robots.txt`.
* Descriptive `alt` text on every image; decorative images use `alt=""`.
* Internal linking: breadcrumbs, related articles, previous/next, category pages, tag links.
* Mobile-first responsive layout, `loading="lazy"` + `srcset` images, `defer` scripts,
  no render-blocking JavaScript, system-font fallback if the web font fails.
* Accessible: skip link, visible focus rings, `aria-expanded` on menus, `aria-live` on search
  results and form status, labelled form fields, `prefers-reduced-motion` support.
* `noindex` on the 404 page.

---

## 11. Troubleshooting

| Problem | Fix |
|---|---|
| Styles missing on GitHub Pages | Check that `assets/css/style.css` was uploaded and the path is `assets/…` (case-sensitive). |
| Pages show but images are broken | Image file names are case-sensitive on Linux servers; keep them lowercase. |
| Ad slot shows nothing | Expected until you paste code. After pasting, hard-reload (Ctrl+Shift+R). |
| Ad slot shows a tall empty box | The ad did not fill; check the placement is active and not blocked. The site auto-collapses empty slots after load. |
| Canonicals point to `YOURSITE.com` | You have not done §2. |
| Search finds nothing | `assets/js/data.js` is missing or blocked; check the browser console. |
| Dark mode does not stick | `localStorage` is disabled in private windows; the site then follows the OS setting. |
| 404 page not used | GitHub Pages uses `404.html` from the repository root automatically. |

---

## 12. Licence and credits

* Code and text in this project were written for InfoVista Hub. Use them on your own site.
* Cover art, logo and OG images are generated abstract graphics — no stock photos, no
  third-party assets, nothing to license.
* Fonts: "Plus Jakarta Sans" is loaded from Google Fonts under the SIL Open Font License, with a
  system-font fallback if it cannot load.
* Article text is original sample content. It is general information, not professional advice —
  see `disclaimer.html`.
