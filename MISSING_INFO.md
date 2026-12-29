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

- [ ] **Article URLs** — the five article titles on `/about/` have no links
      (none were provided). Add URLs to `content/profile.ts` `writing[]` when
      available; the UI currently renders titles only.
- [ ] **Talk** — UINXT 2021 bonus talk “Svelte” is listed by title only; add
      a recording/slides link if one exists.

## Deployment

- [ ] Push to `codeabider/portfolio` and enable **Settings → Pages →
      GitHub Actions** (see DEPLOYMENT.md). No push or deploy has been made
      from this implementation.
