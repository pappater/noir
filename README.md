# Pappater — Symmetry & Systems

Monochrome interactive showcase for **Pappater**, housing **StoreSync**, **ShopCast**, **CribWatch**, and open studio experiments.

Live target: https://pappater.github.io/noir/

## Included Solutions

- **01 / StoreSync** — https://github.com/pappater/StoreSync
- **02 / ShopCast** — https://github.com/pappater/ShopCast
- **03 / CribWatch** — https://github.com/pappater/CribWatch
- **04 / Open Lab** — https://github.com/pappater

## GitHub Pages Deployment

Pushes to `main` automatically trigger `.github/workflows/deploy.yml`, which builds the static site (`npm run build:noir`) and deploys `./dist` to GitHub Pages.

To enable Pages on your `pappater/noir` repository:

1. Open **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.

## Local Development

```bash
npm install
npm run dev
```

Build for `/noir/`:

```bash
npm run build:noir
```
