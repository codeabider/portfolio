# Missing info / owner decisions

Nothing here blocks the site. These are the items only the owner can supply.

## Review before publishing

- [ ] **Case studies** — all four are `needsReview: true`. Read each
      `/experience/<slug>/` page and set `needsReview: false` when approved
      (see CONTENT_GUIDE.md).
- [ ] **Public contact details** — email (`hbilaiya2@gmail.com`) and location
      (Pune, India) are published; phone number deliberately omitted. Confirm
      this is the intended public posture.
- [ ] **Resume PDF** — not published. Decide whether to link a tailored PDF
      from `/contact/` (it would need to live outside the gitignored
      `resume/` folder, e.g. a public asset or release download).

## Assets / demos

- [ ] **Local-only projects** (magical-companion, local-ai-observer,
      workout-buddy, magic-wand, ai-agent-tutorial) have no public repo or
      demo — pages say so honestly. Publishing a repo or recorded walkthrough
      would let the `linksNote` be replaced with real links.
- [ ] **workout-tracker** — the live app gates behind sign-in, so the preview
      is an illustration. A logged-in capture would be a more accurate
      preview if you want one.
- [ ] **thank-you-note-threejs** — the 3D text only appears after typing a
      name; preview is an illustration for the same reason.
- [ ] **Real microphone/speaker test** for Magical Companion (headless Chrome
      used a fake mic during development) — affects the honest status text.

## Writing

- [x] **Article URLs** — supplied 2026-12-31 from the link annotations in the
      owner's resume PDF; added to `content/profile.ts` `writing[]` (Medium
      URLs) and `/about/` now links each title (external ↗).
- [x] **Talk** — the UINXT 2021 bonus talk “Svelte” now links to its YouTube
      recording (`https://youtu.be/k3PKQ8a1dtE`), confirmed via YouTube oEmbed
      (“UINXT 2021 - India Edition - Bonus Talk - Svelte”, Globant).

## Deployment

- [ ] Push to `codeabider/portfolio` and enable **Settings → Pages →
      GitHub Actions** (see DEPLOYMENT.md). No push or deploy has been made
      from this implementation.
