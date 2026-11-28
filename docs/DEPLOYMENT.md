# Deployment

`npm run build` produces a fully static site in `dist/` (an `index.html` plus hashed JS and CSS
files). Any static host can serve it.

`miskatshowmik.space` is **currently on Vercel** (`www` is a CNAME to `vercel-dns-017.com`), still
serving the old Flutter build. The simplest path is to point that same Vercel project at this
repo, so the domain and HTTPS settings stay as they are.

## 1. Put the code on GitHub

Vercel deploys from a Git repository.

```bash
git init
git add .
git commit -m "Rebuild portfolio in React"
git branch -M main
git remote add origin https://github.com/Miskat-UL/portfolio.git   # create this repo on GitHub first
git push -u origin main
```

`node_modules/` and `dist/` are already excluded by `.gitignore`.

## 2a. Reuse the existing Vercel project (recommended)

This keeps the domain attached, so no DNS changes are needed.

1. Open the existing project at [vercel.com/dashboard](https://vercel.com/dashboard).
2. **Settings → Git**: connect (or switch) it to the new GitHub repo, production branch `main`.
3. **Settings → Build and Deployment**:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
   - Node.js Version: 20.x or newer
4. **Deployments → Redeploy** (or push any commit). When it finishes, `www.miskatshowmik.space`
   serves the React site.

## 2b. Or create a fresh Vercel project

1. **Add New → Project**, import the GitHub repo. Vercel detects Vite and fills in the settings
   from step 3 above. Deploy.
2. Move the domain: in the **old** project go to **Settings → Domains** and remove
   `miskatshowmik.space` and `www.miskatshowmik.space`, then add both under the **new**
   project's **Settings → Domains**.
3. The DNS records already point at Vercel, so no registrar changes are needed. Vercel shows a
   green check once the domain is verified.

## Updating the live site later

After setup, every push to `main` redeploys automatically:

```bash
# edit src/data/content.ts, then:
npm run build        # optional local check that it compiles
git add .
git commit -m "Add new article"
git push
```

Pushes to other branches get their own preview URL, which is handy for trying a redesign
without touching the live site.

## Checking a build locally

```bash
npm run build
npm run preview      # serves dist/ at http://localhost:4173
```

## Other hosts

Use the same build settings anywhere: build command `npm run build`, publish directory `dist`.

- **Netlify:** "Add new site → Import from Git", then set the custom domain under Domain
  management.
- **Cloudflare Pages:** "Create → Pages → Connect to Git", framework preset "Vite".
- **GitHub Pages:** if served from `https://<user>.github.io/<repo>/` (not a custom domain), set
  `base: '/<repo>/'` in `vite.config.ts`. With a custom domain, the default `/` is correct.

When moving the domain to a different host, update the DNS records at your registrar to the values
that host provides. That replaces the current Vercel CNAME and A records.
