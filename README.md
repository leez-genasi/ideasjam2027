# IdeasJam 2027

## Deploy to GitHub Pages

This project is configured for the repository's project site:
`https://leez-genasi.github.io/ideasjam2027/`.

The `Deploy to GitHub Pages` workflow builds the Vite app and publishes `dist`
whenever a commit is pushed to `main`. It can also be started manually from the
repository's **Actions** tab.

To enable deployment:

1. Open **Settings → Pages** in the GitHub repository.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to `main` or run **Deploy to GitHub Pages** from the **Actions** tab.

The workflow publishes the site at the URL above. The `404.html` fallback keeps
client-side routes such as `/timeline` working when opened directly or refreshed.
