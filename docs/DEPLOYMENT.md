# Deployment

The site is a static build (`dist/`). It is published to GitHub Pages by a GitHub Actions workflow.

- Repository: <https://github.com/jCpE3/johnpaulsemreno>
- Live site: <https://jcpe3.github.io/johnpaulsemreno/>

## One-time setup

1. Repository Settings, Pages, Build and deployment, Source: **GitHub Actions**.
   (If Source is "Deploy from a branch", GitHub serves the raw source files and the page is blank.)
2. Push the repository, including `.github/workflows/deploy.yml`.
3. If git says "This repository moved", point your local copy at the new address:

   ```
   git remote set-url origin https://github.com/jCpE3/johnpaulsemreno.git
   ```

## Every update

```
git status
git add -A
git commit -m "Describe the change"
git push
```

Then open the Actions tab. The workflow "Deploy to GitHub Pages" runs in about a minute. When it is green, refresh the site with Ctrl+F5.

## What the workflow does

File: `.github/workflows/deploy.yml`. It runs on every push to `main` and can also be started by hand (Actions tab, Run workflow).

1. `build` job
   - Checks out the code and installs Node 22 with the npm cache.
   - `npm ci` installs the exact versions from `package-lock.json`.
   - `npm run build` regenerates the Portfolio PDF (`prebuild`) and builds the site into `dist/`. The environment variable `BASE_PATH` is set to `/<repository name>/`, so files are linked as `/johnpaulsemreno/assets/...`.
   - Uploads `dist/` as the Pages artifact.
2. `deploy` job publishes the artifact to the `github-pages` environment.

Because the base path is taken from the repository name, renaming the repository needs no code change.

## Why a base path is needed

A GitHub Pages "project site" lives at `https://<user>.github.io/<repository>/`, not at the root.
Without the base path the browser asks for `https://<user>.github.io/assets/index.js`, gets a 404 and shows a blank page.
See [ARCHITECTURE.md](ARCHITECTURE.md#base-path-rule-important) for how the code uses it.

## Using a custom domain or a root address

If the site is served from the root of a domain (for example `www.example.com`), the base must be `/`.
In `deploy.yml` change the build step to:

```yaml
      - run: npm run build
        env:
          BASE_PATH: /
```

## Other hosts (Vercel, Netlify)

No change is needed. `BASE_PATH` is not set there, so the base is `/`. Framework preset: Vite. Build command: `npm run build`. Output folder: `dist`.

## Troubleshooting

| Symptom | Cause and fix |
| --- | --- |
| Blank white page | Pages source is not GitHub Actions, or the workflow has not run yet. Check Settings, Pages, and the Actions tab |
| Blank page and 404 in the browser console for `/assets/...` | The site was built without `BASE_PATH`. Use the workflow, do not upload a local `dist/` by hand |
| Page loads but images are missing | The image files are not committed (check `git status` and `.gitignore`), or the path in `content.js` does not start with `base +` |
| Images work locally but not on Pages | A path in the code starts with `/`. Use `base +` (or `import.meta.env.BASE_URL`) |
| `npm ci` fails in Actions | `package.json` and `package-lock.json` disagree. Run `npm install` locally and commit both files |
| Build fails in the PDF step | Check the Actions log. The script prints the error. Run `npm run pdf` locally to reproduce |
| Push is rejected, mentions `workflow` scope | The login used by git may not add workflow files. Sign in again, or use a token with the `workflow` scope |
| Resume or CV link gives 404 | The PDFs are missing from `public/documents/` or the file names do not match `content.js`. Commit them |
| Old version still showing | Hard refresh (Ctrl+F5). Check that the latest Actions run is green |

## Before making the repository public (checklist)

- `private/` is not in the repository (`git ls-files private` prints nothing).
- `public/documents/` contains only the Resume and CV you want public. They are open downloads and stay in the git history.
- The Resume and CV do not show a phone number or home address you want to keep private.
- No image in `public/images/` shows an internal IP, username, hostname, QR code, certificate number or signature.
- Delete image files that are not used anywhere (they are public anyway).
- The git history contains no secrets or personal documents (this repository was reset to a clean history once; do not commit those files again).
- Two-factor authentication is on for the GitHub account.
