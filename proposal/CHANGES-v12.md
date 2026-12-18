# Deck v12: changes from v11

Built 2 Dec 2026 from `proposal/build.js`, PDF from PowerPoint. v11 kept as `SSOI-Website-Proposal-v11.pptx` / `.pdf`. Full text: `deck-text-v12.md`. Reason: show the finished demo and its own speed score instead of describing them (Amit, 2 Dec).

- **Slide 3** (speed): the "my own site, built the same way" rows → **the client's own demo** (test link, deployed `3074bcc`). New PageSpeed run 2 Dec 2026 for both sites: ssoi.co.in mobile 58/79/88/62, desktop 48/79/92/62; demo mobile and desktop 100/100/100/69. Footnote explains 69 (test link is noindex on purpose, switched off at launch). Added a cropped PageSpeed report image as proof (`shots/psi-demo-mobile.png`). Bottom bar "Target 90+" → "Target was 90+. Your new home page already scores 100 for speed on both phone and computer."
- **Slide 6** (home page): the text list → **real screenshots**: desktop 1440 px in a browser frame + phone 390 px in a phone frame, QR code and clickable test link, three short bullets (other sections, call bar, "photos are from your current site; samples are marked"). Screenshots taken with headless Chrome, reduced motion so the banner is on slide 1 (`shots/demo-desktop.jpg`, `shots/demo-phone.jpg`, `shots/qr-demo.png`).
- **Slide 7** (Opens fast): "Pages load quickly on phones…" → "Your home page demo scores 100 out of 100 for speed on Google's test. Google prefers fast websites."
- **Slide 10** (Free home page demo): "I first make your home page…" → "Your home page is already made (slide 6). Open it on your phone and tell me what to change, before paying anything."
- **Slide 12** (Week 0): "I make your home page and share a link…" → "Your home page is ready on a test link…".
- **Slide 16**: "See the free home page demo" → "Open your free home page demo (slide 6)".
- Agreement unchanged.

**Retake screenshots** (from `proposal/`): `node shoot.mjs <url> shots/desktop-hero.png 1440 900 1.5 0 7000` and `node shoot.mjs <url> shots/phone-hero.png 390 844 3 1 7000`, then convert to `demo-desktop.jpg` / `demo-phone.jpg` with sharp (quality 86, phone resized to 900 px wide) and run `node build.js`. PageSpeed: run it in a browser at pagespeed.web.dev (the free API quota was used up on 2 Dec), then `node shoot.mjs "<report link>?form_factor=mobile" shots/psi-mobile.png 1280 1000 1.5 0 15000` and crop.

Render-checked: all 16 slides exported as PNG (`preview/v12-slide*.png`); slides 3, 6, 7, 10, 12, 16 looked at. No overflow.
