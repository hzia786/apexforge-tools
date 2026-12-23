# Deploy SEOXoom Tools on Cloudflare Pages

Static site. No build step. Recommended domain: `webtools.seoxoom.com`

## 1. Push to GitHub
1. Create a repository (e.g. `seoxoom-tools`).
2. Upload the contents of this folder (not a nested zip).
3. Make sure these files are in the **repo root**:
   - `index.html`
   - `wrangler.jsonc`
   - `css/`
   - `js/`
   - `tools/`
   - `robots.txt`
   - `sitemap.xml`
4. Do **not** include a `_redirects` file (it caused the previous deploy error).

## 2. Cloudflare Pages
1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
2. Select the repository.
3. Settings:
   - **Framework preset:** None
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/` or `.`
   - **Deploy command:** leave empty for Pages (do not use `npx wrangler deploy` unless you are using Workers Assets on purpose)
4. Save and deploy.

### If you must use Wrangler
`wrangler.jsonc` is already set for static assets. Deploy command:

```bash
npx wrangler deploy
```

Do not add a `_redirects` file with comments. Cloudflare rejects those.

## 3. Custom domain
1. Pages project → Custom domains → Add `webtools.seoxoom.com`.
2. Cloudflare will add the CNAME/DNS record if the zone is on Cloudflare.
3. Wait for the certificate.

## 4. Blog
`/blog.html` redirects to https://seoxoom.com/blog/

## 5. Google AdSense
Ad slots are in the layout (`ad-slot` class). After approval:
1. Add your AdSense script in `index.html` `<head>`.
2. Place units inside the `.ad-slot` containers.
3. Do not place ads over buttons or inputs.

## 6. After deploy
- Home: `https://webtools.seoxoom.com/`
- All tools: `https://webtools.seoxoom.com/tools/all.html`
- Example: `https://webtools.seoxoom.com/tools/keyword-density-checker.html`
