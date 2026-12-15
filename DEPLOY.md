# Deploy Ainternals to GitHub Pages

Repo: https://github.com/euphoricmangat/ainternals  
Expected URL: https://euphoricmangat.github.io/ainternals/

## Why the workflow is not on `main` yet

`gh` authenticated with an OAuth app that lacks the **`workflow`** scope, so Git rejects pushes that add or update `.github/workflows/deploy.yml`.

## Enable deploy (pick one)

### A — Re-auth `gh` with workflow scope, then push the file

```bash
gh auth refresh -s workflow
# from AI-internals/
git add .github/workflows/deploy.yml
git commit -m "Add GitHub Pages Astro deploy workflow."
git push origin main
```

Then: GitHub repo → **Settings → Pages → Build and deployment → GitHub Actions**.

### B — Paste the workflow in the GitHub UI

1. Create `.github/workflows/deploy.yml` on GitHub (web editor) using the local copy in this repo.
2. Settings → Pages → Source: **GitHub Actions**.

The workflow file content matches [linternals](https://github.com/euphoricmangat/linternals) deploy (Astro build + `actions/deploy-pages`).
