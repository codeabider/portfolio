# Project preview clips

Drop short muted screen recordings here and they can replace the still preview
image on project cards (see the commented `TODO(video previews)` block in
`src/lib/components/ProjectCard.svelte`).

- Name each clip after the project slug: `<slug>.mp4` (e.g.
  `workout-tracker.mp4`), optionally `<slug>.webm` alongside it.
- 20 seconds, 1280×800 or 1280×720, H.264 MP4 (`yuv420p`, `-movflags +faststart`),
  no audio track needed — the card plays it `muted loop playsinline`.
- Keep each file small (aim ≤ 2–3 MB): GitHub Pages serves files straight from
  the repo, blocks pushes over 100 MB per file, and does not support Git LFS.
- Example: `ffmpeg -i grab.mov -t 20 -vf scale=1280:-2 -an -c:v libx264 -crf 28 -preset slow -movflags +faststart -pix_fmt yuv420p workout-tracker.mp4`
- Existing slugs: `ai-agent-tutorial`, `birthday-card`, `local-ai-observer`,
  `magic-wand`, `magical-companion`, `thank-you-note-threejs`, `workout-buddy`,
  `workout-tracker`.
