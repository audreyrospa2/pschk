# Pacific Swimming Club (太平洋游泳會)

Astro static site, 3 languages (`/zh-hk/`, `/zh-cn/`, `/en/`), admin panel at `/admin/`,
auto-deployed to a cPanel subdomain by GitHub Actions over FTP.

## Run locally
    npm install
    npm run dev          # http://localhost:4321  (admin: /admin/)

## 1. Put it on GitHub
Create a repo, push this folder to `main`. Then edit `public/admin/config.yml` and set
`repo: your-username/your-repo`.

## 2. cPanel
1. Domains / Subdomains: create e.g. `club.yourdomain.com` and note its document root
   (usually `/home/USER/club.yourdomain.com` or `public_html/club`).
2. FTP Accounts: create an account whose directory is that document root. Use this account only for deploys.
   Note the FTP host shown in cPanel.
3. Turn on a free SSL (AutoSSL / Let's Encrypt) for the subdomain.

## 3. GitHub settings (Settings > Secrets and variables > Actions)
Secrets: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`
Variables:
- `SITE_URL`: `https://club.yourdomain.com`
- `FTP_SERVER_DIR`: `./` if the FTP account's home is the document root, otherwise the path, ending in `/`
- `FTP_PROTOCOL`: `ftps` (default). If the connection fails with a certificate error, set `ftp`.
- `FTP_PORT`: only if not 21

Every push to `main` builds and uploads `dist/`. The first run uploads everything; later runs only changed files.

## 4. Admin panel
Open `https://club.yourdomain.com/admin/` > Sign in with GitHub token.
Create a fine-grained token at github.com/settings/personal-access-tokens:
only this repo, permission **Contents: Read and write**. Each save in the admin is a commit,
and the Action then publishes it (about 1 to 2 minutes).
Only people who can write to the repo can edit, so anyone else seeing the login page can do nothing.

## Editing content
- Home text and numbers: Admin > Pages > Home page (each field has 繁 / 简 / EN tabs)
- News: Admin > Club news. Add a photo and the card and the pop-up show it automatically.
- Fax and social links: Admin > Site settings (icons stay hidden until a URL is entered)

## Adding the next pages
Create `src/pages/[lang]/about.astro` (copy the home page's structure), then set `ready: true`
for it in `src/i18n/ui.ts`. Until then its menu item is greyed out.
