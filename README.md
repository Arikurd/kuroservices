# KURO Service — Website

You own all the code. No build tools, no frameworks, no monthly fees.

## 1. Open it locally
Double-click `index.html` — it opens in your browser. That's the whole site.

## 2. Edit your content
Open `data.js` in any text editor (Notepad, VS Code, TextEdit). Everything editable is there:

- **Business info** — name, phone, email, address, warranty text
- **Opening hours** — the `hours` object (0 = Sunday, 6 = Saturday)
- **Services** — add, remove, change prices/times/notes
- **Reviews** — the marquee testimonials
- **FAQ** — questions and answers
- **Customer types** — the four tiers + what each gets
- **Theme colors** — `accent` and `accent2` hex codes

Save the file, refresh the browser. Done.

## 3. Publish it online (free)

**Option A — Netlify Drop (fastest, ~30 seconds):**
1. Go to https://app.netlify.com/drop
2. Drag the whole `kuro-service` folder onto the page
3. You get a free live URL instantly. Rename the site in settings.

**Option B — GitHub Pages:**
1. Create a GitHub account and a new repo called `kuro-service`
2. Upload all 5 files
3. Repo Settings → Pages → Source: `main` branch → Save
4. Your site goes live at `https://YOURNAME.github.io/kuro-service`

**Option C — Any shared host (cPanel, Hostinger, Namecheap):**
Upload the 5 files into `public_html` via FTP or File Manager.

## 4. Connect a domain (optional, ~$10/year)
Buy a domain (Namecheap, Cloudflare, etc.) and point it at your host.
Netlify and GitHub Pages both let you add a custom domain in their settings.

## 5. What updates automatically
- "Open now / Closed" status — based on `hours`
- Next available booking slots — based on real time
- Live estimator bar — based on `mins` values
- Service pre-fill when a service card is clicked

## 6. What's stored where
- Customer accounts: browser `localStorage` (per-device, per-browser)
- No server, no database. If you need real accounts across devices later,
  connect a backend like Supabase or Firebase — but for a local shop this is fine.

## 7. Backups
Keep a copy of `data.js` somewhere safe. That's where your content lives.