# PhD Student Website

A fast, static, single-page academic site. No build step, no dependencies.

## Deploy on GitHub Pages

1. Create a repository named **`irzamsarfraz.github.io`** (exactly that).
2. Upload everything in this folder to the repo root (or `git push` it).
3. In the repo: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**.
4. Visit `https://<your-username>.github.io` after a minute or two.

## Customize

- **Text and links:** edit `index.html`. Search for any text you want to change.
- **Photo:** add `assets/profile.jpg` (square, ~600px). A placeholder shows until you do.
- **CV:** `assets/cv.pdf` is already included; replace it when you update your CV.
- **Publications:** copy a `<li class="pub">` block. Set `data-type` to `first` or `coauthor` so the filters work.
- **Colors and fonts:** change the variables at the top of `style.css`.

## Preview locally

    python3 -m http.server 8000

then open http://localhost:8000.

## Logos

`assets/logos/bu.png` is included. To add a logo for another institution, save a square image as `govt.png`.
Until a file exists, a short text badge (NTU, LUMS, GMDC) is shown instead.
