# Paul Ricci Real Estate

The static website lives in `dist/`. The HTML, styles, scripts, local fonts, photos and videos in that folder are the editable source. The static pages need no build. The separate newsletter function uses Node.js 20+ and Nodemailer. The preview uses illustrative listings, links to Kokomo Realty for live MLS search and includes two local videos. Live IDX and social feed credentials are not part of this project.

## Run locally

Run `python3 -m http.server 8080 --bind 127.0.0.1 --directory dist` and open http://127.0.0.1:8080. This static-only server serves the signup page at `/coastal-brief.html`. Vercel supplies the clean route and the API. Run `sh scripts/check.sh` and, with dependencies installed using `npm ci`, `npm test` before committing. Tests mock delivery and never send mail.

## GitHub

The owner chooses the repository. Use an empty private repository for a new project. For an existing project, compare the histories before integrating any changes. GitHub access in ChatGPT and Git authentication in a terminal are separate.

With authenticated HTTPS Git access, run `sh scripts/connect-github.sh OWNER/REPOSITORY` once in this checkout. The script uses the dedicated `github` remote, pushes main without force, verifies the remote commit, and enables automatic pushes for future main commits. If branch rules require pull requests, follow those rules instead. Each new clone needs its own setup.

Only commits trigger the hook. A failed push leaves the commit intact locally. Check `git status -sb` and `git ls-remote github refs/heads/main` before retrying with `git push github main`. To skip one automatic push, prefix the commit command with `RICCI_SKIP_PUSH=1`. To disable it, run `git config --local --unset ricci.githubURL`.

## The Coastal Brief

`/coastal-brief` rewrites to the static newsletter page. Include the Newsletter navigation link beside Blog, the footer link and the same newsletter stylesheet and script on new pages. The dialog reuses that page’s form. Names and addresses are sent only in a same-origin POST to `/api/coastal-brief`. The browser records timing and suppression flags, without contact details.

Configure these as server-side Vercel secrets, initially scoped to the preview branch only. Never add values to this repository. Redeploy that preview after changing variables.

- `REALTYJUGGLER_PROSPECT_EMAILFEED` holds the unique Prospects address from RealtyJuggler Settings → EmailFeed.
- `GMAIL_USER` holds the sending Gmail address.
- `GMAIL_APP_PASSWORD` holds its Google app password. Never use a normal account password.

The handler waits for Gmail to accept one plain-text message. Only a real preview test can confirm delivery and parsing in Prospects. Check the Email Subscriber category, source, UTC timestamp and name fields. RealtyJuggler may add its own CallNow task. This handler does not distribute newsletters or manage Contacts, campaigns or print mail. The owner must approve the real preview test before configuring Production and releasing to main.

The form blocks repeat clicks. The function coalesces concurrent submissions and remembers accepted email hashes for 15 minutes, with a six-attempt limit per IP over five minutes. These safeguards are local to each warm function instance and reset on cold starts. They do not provide global uniqueness. No database or new billing integration is required.

## Hosting

The GitHub-connected Vercel project uses the repository root, `main` for production, and `dist` as its static output directory. Keep preview deployments separate from the production domain.
