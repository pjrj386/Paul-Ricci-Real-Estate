# Paul Ricci Real Estate

The static website lives in `dist/`. The HTML, styles, scripts, local fonts, photos and videos in that folder are the editable source. There is no build or dependency installation step. The preview uses illustrative listings, links to Kokomo Realty for live MLS search and includes two local videos. Live IDX and social feed credentials are not part of this project.

## Run locally

Run `python3 -m http.server 8080 --bind 127.0.0.1 --directory dist` and open http://127.0.0.1:8080. Run `sh scripts/check.sh` with Node.js 18 or later before committing.

## GitHub

The owner chooses the repository. Use an empty private repository for a new project. For an existing project, compare the histories before integrating any changes. GitHub access in ChatGPT and Git authentication in a terminal are separate.

With authenticated HTTPS Git access, run `sh scripts/connect-github.sh OWNER/REPOSITORY` once in this checkout. The script uses the dedicated `github` remote, pushes main without force, verifies the remote commit, and enables automatic pushes for future main commits. If branch rules require pull requests, follow those rules instead. Each new clone needs its own setup.

Only commits trigger the hook. A failed push leaves the commit intact locally. Check `git status -sb` and `git ls-remote github refs/heads/main` before retrying with `git push github main`. To skip one automatic push, prefix the commit command with `RICCI_SKIP_PUSH=1`. To disable it, run `git config --local --unset ricci.githubURL`.

## Future hosting

When ready, import the GitHub repository into Vercel with the repository root as the project root, Other as the preset and main as the production branch. The included vercel.json sets the output directory to dist. No Vercel account or domain is connected by this file. Review the sample listings and contact details before a public launch.
