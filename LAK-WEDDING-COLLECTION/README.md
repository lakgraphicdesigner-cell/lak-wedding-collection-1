# LAK Global Designer — Wedding Digital Experiences

Static site (no build step, no backend, no absolute paths). Open `index.html` through any static host.

## Publish on GitHub Pages
1. Create a new public GitHub repository (e.g. `lak-wedding-collection`).
2. Upload the **contents** of this folder so `index.html` sits at the repository root. Use "Add file → Upload files" and drag in everything: `index.html`, `README.md`, and the `assets`, `css`, `js`, `opening`, `slides` and `invitations` folders. (Large files such as videos upload fine in the browser up to 25 MB each; all are under that.)
3. Go to **Settings → Pages**. Under "Build and deployment" choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then Save.
4. After about a minute the site is live at `https://<your-username>.github.io/<repository-name>/`.

## Structure (top to bottom)
1. Slide 01 — opening identity (`opening/slide-01.html`) + "Take a demo" strip
2. Slide 02 — collection introduction (`opening/slide-02.html`)
3. The wedding collection — 8 videos (`assets/videos/`), with demo links
4. **Slide 09 — Customisation, the original supplied file** (`slides/slide-09.html`, assets in `assets/images/custom/`) — second-last
5. Final contact section — last (also linked as "Contact" in the navigation bar)

Files: `css/style.css` and `js/site.js` drive the page shell. Slides 01, 02 and 09 are embedded as their own pages so their CSS/JS cannot clash with the site.

## Links used
- Take a Demo: https://lakgraphicdesigner-cell.github.io/wedding-invite-1/#invite
- Book a 20-min discussion: https://forms.gle/E8zhps7BcRD9jg4n8

## Notes
- Brand icons in the contact section are Font Awesome Free brand glyphs (CC BY 4.0).
- `assets/videos/mor-naach-demo.mp4` and `assets/images/mor-naach/` are no longer shown (they belonged to the replaced second-last section) but are kept in case you need them.
